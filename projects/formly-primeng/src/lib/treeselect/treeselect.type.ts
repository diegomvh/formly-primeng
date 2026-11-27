import { AfterViewInit, Component, ChangeDetectionStrategy, Type, viewChild } from '@angular/core';
import { FieldType, FieldTypeConfig, FormlyFieldConfig, FormlyModule } from '@ngx-formly/core';
import { FormlyPrimengFieldProps } from '../field';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { TreeNode } from 'primeng/api';
import { TreeFilterEvent, TreeNodeSelectEvent, TreeNodeUnSelectEvent } from 'primeng/tree';
import { TreeSelect, TreeSelectModule, TreeSelectNodeCollapseEvent, TreeSelectNodeExpandEvent } from 'primeng/treeselect';
import {
  FormlyPrimengFieldAriaProps,
  FormlyPrimengFieldEventProps,
  FormlyPrimengFieldOverlayProps,
} from '../field/field.props';
import { FormlyAsyncPipe } from '../pipes/formly-async.pipe';

/** Payload of `change` / `onChange`: emitted on node select, node unselect and clear. */
export interface FormlyPrimengTreeselectChangeEvent {
  originalEvent?: Event;
  /**
   * Plain copy of the selected TreeNode (without parent, children, expanded and partialSelected)
   * in 'single' mode, an array of them in 'multiple' and 'checkbox' modes.
   */
  value: TreeNode | TreeNode[] | null;
}

/** Copy of a node without its tree links and UI state, so the model has no cycles. */
function toPlainNode(node: TreeNode): TreeNode {
  const { parent, children, expanded, partialSelected, ...plain } = node;
  return plain;
}

function toPlainValue(value: TreeNode | TreeNode[] | null | undefined): TreeNode | TreeNode[] | null {
  if (!value) {
    return null;
  }
  return Array.isArray(value) ? value.map(toPlainNode) : toPlainNode(value);
}

type TreeselectEvent<E> = (field: FormlyFieldConfig<FormlyPrimengTreeselectProps>, event: E) => void;

export interface FormlyPrimengTreeselectProps extends
  FormlyPrimengFieldProps,
  FormlyPrimengFieldAriaProps,
  FormlyPrimengFieldOverlayProps,
  FormlyPrimengFieldEventProps<FormlyPrimengTreeselectProps> {
  // Selection
  /** Defaults to 'single'. */
  selectionMode?: 'single' | 'multiple' | 'checkbox';
  /** How selected nodes are shown in 'multiple' / 'checkbox' modes. Defaults to 'comma'. */
  display?: 'comma' | 'chip';
  /** In 'multiple' mode, require Ctrl/Cmd to add to the selection. Defaults to false. */
  metaKeySelection?: boolean;
  /** In 'checkbox' mode, checking a node checks its descendants. Defaults to true. */
  propagateSelectionDown?: boolean;
  /** In 'checkbox' mode, checking all children checks the parent. Defaults to true. */
  propagateSelectionUp?: boolean;
  /** Defaults to true when the field isn't required. */
  showClear?: boolean;
  // Filter
  filter?: boolean;
  /** Field(s) of the node to search, comma separated. Defaults to 'label'. */
  filterBy?: string;
  /** 'lenient' keeps the parents of matching nodes; 'strict' also requires the parent to match. */
  filterMode?: 'lenient' | 'strict';
  filterPlaceholder?: string;
  resetFilterOnHide?: boolean;
  filterInputAutoFocus?: boolean;
  // Overlay
  /** Max height of the panel. Defaults to '400px'. */
  scrollHeight?: string;
  emptyMessage?: string;
  // Loading and large trees
  loading?: boolean;
  loadingMode?: 'mask' | 'icon';
  virtualScroll?: boolean;
  virtualScrollItemSize?: number;
  // Appearance
  size?: 'small' | 'large';
  variant?: 'filled' | 'outlined';
  autofocus?: boolean;
  // Events
  onChange?: TreeselectEvent<FormlyPrimengTreeselectChangeEvent>;
  onNodeSelect?: TreeselectEvent<TreeNodeSelectEvent>;
  onNodeUnselect?: TreeselectEvent<TreeNodeUnSelectEvent>;
  onNodeExpand?: TreeselectEvent<TreeSelectNodeExpandEvent>;
  onNodeCollapse?: TreeselectEvent<TreeSelectNodeCollapseEvent>;
  onFilter?: TreeselectEvent<TreeFilterEvent>;
  onClear?: TreeselectEvent<void>;
}

export interface FormlyPrimengTreeselectConfig extends FieldTypeConfig<FormlyPrimengTreeselectProps> {
  type: 'treeselect' | Type<FormlyFieldTreeselect>;
}

@Component({
  selector: 'formly-primeng-treeselect',
  imports: [CommonModule, ReactiveFormsModule, FormlyModule, FormlyAsyncPipe, TreeSelectModule],
  template: `
    <p-treeselect
      [dt]="props.dt"
      [unstyled]="props.unstyled"
      [pt]="props.pt"
      [ptOptions]="props.ptOptions"
      [required]="props.required ?? false"
      [invalid]="props.invalid ?? false"
      [disabled]="props.disabled ?? false"
      [name]="props.name"
      [fluid]="props.fluid"
      [size]="props.size"
      [variant]="props.variant"

      [placeholder]="props.placeholder"
      [options]="(props.options | formlyAsync: field | async) ?? []"
      [selectionMode]="props.selectionMode ?? 'single'"
      [display]="props.display ?? 'comma'"
      [metaKeySelection]="props.metaKeySelection ?? false"
      [propagateSelectionDown]="props.propagateSelectionDown ?? true"
      [propagateSelectionUp]="props.propagateSelectionUp ?? true"
      [showClear]="props.showClear ?? !props.required"
      [filter]="props.filter ?? false"
      [filterBy]="props.filterBy ?? 'label'"
      [filterMode]="props.filterMode ?? 'lenient'"
      [filterPlaceholder]="props.filterPlaceholder"
      [resetFilterOnHide]="props.resetFilterOnHide ?? true"
      [filterInputAutoFocus]="props.filterInputAutoFocus ?? true"
      [appendTo]="props.appendTo"
      [scrollHeight]="props.scrollHeight ?? '400px'"
      [emptyMessage]="props.emptyMessage ?? ''"
      [loading]="props.loading ?? false"
      [loadingMode]="props.loadingMode ?? 'mask'"
      [virtualScroll]="props.virtualScroll"
      [virtualScrollItemSize]="props.virtualScrollItemSize"
      [tabindex]="props.tabindex?.toString()"
      [autofocus]="props.autofocus ?? false"
      [ariaLabel]="props.ariaLabel"
      [ariaLabelledBy]="props.ariaLabelledBy"

      [formControl]="formControl"
      [formlyAttributes]="field"

      (onNodeSelect)="emitChange($event.originalEvent); props.onNodeSelect && props.onNodeSelect(field, $event)"
      (onNodeUnselect)="emitChange($event.originalEvent); props.onNodeUnselect && props.onNodeUnselect(field, $event)"
      (onNodeExpand)="props.onNodeExpand && props.onNodeExpand(field, $event)"
      (onNodeCollapse)="props.onNodeCollapse && props.onNodeCollapse(field, $event)"
      (onClear)="emitChange(); props.onClear && props.onClear(field)"
      (onFilter)="props.onFilter && props.onFilter(field, $event)"
      (onFocus)="props.focus && props.focus(field, $event) || props.onFocus && props.onFocus(field, $event)"
      (onBlur)="props.blur && props.blur(field, $event) || props.onBlur && props.onBlur(field, $event)"
      (onShow)="props.onShow && props.onShow(field, $event)"
      (onHide)="props.onHide && props.onHide(field, $event)"
    >
    </p-treeselect>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormlyFieldTreeselect extends FieldType<FormlyPrimengTreeselectConfig> implements AfterViewInit {
  override defaultOptions?: Partial<FormlyPrimengTreeselectConfig> = {
    props: {
    },
  };

  private treeSelect = viewChild.required(TreeSelect);

  /**
   * PrimeNG sets `parent` on the option nodes, so its value is cyclic and formly's model clone
   * overflows the stack. The control receives plain copies instead. This wraps the change callback
   * rather than using formly parsers: a parser writes the value back to the view, and
   * TreeSelect.writeValue resets the expanded and partially checked state on every click.
   */
  ngAfterViewInit(): void {
    const treeSelect = this.treeSelect();
    const wrap = (fn: (value: any) => void) => (value: any) => fn(toPlainValue(value));
    treeSelect.onModelChange = wrap(treeSelect.onModelChange as (value: any) => void);
    const registerOnChange = treeSelect.registerOnChange.bind(treeSelect);
    treeSelect.registerOnChange = (fn: (value: any) => void) => registerOnChange(wrap(fn));
  }

  /** p-treeselect has no onChange output: select, unselect and clear stand in for it. */
  protected emitChange(originalEvent?: Event): void {
    const event: FormlyPrimengTreeselectChangeEvent = { originalEvent, value: this.formControl.value ?? null };
    if (this.props.change) {
      this.props.change(this.field, event);
    } else if (this.props.onChange) {
      this.props.onChange(this.field, event);
    }
  }
}

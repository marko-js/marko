// tags/show-label.marko
_shells({ c: "c;D ;<i> </i>" });
var show_label_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<i>${_text_mark($scope0_id, "a", $global$1.label, 1, 4, 0)}</i>`);
	_fill_global_subscribe("c0", $scope0_id);
	_scope($scope0_id, {});
});

// tags/holder.marko
const $template = "<button></button><!><!>";
const $walks = " b%c";
const $setup$1 = [[], ["b1"]];
_shells({ b: "b !b1; b%;<button></button><!><!>" });
var holder_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_tag = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let rows = [1];
	_html(`<button></button>${_el_mark($scope0_id, "a")}`);
	_for_of(rows, (row) => {
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "a", input.tag, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b0");
		_scope($scope1_id, {});
	}, (row) => row, $scope0_id, "b");
	_script($scope0_id, "b1");
	$fg__input_tag && _patch_render($scope0_id, "b0", "e");
	_patch_let($scope0_id, "b2", rows);
	_scope($scope0_id, {
		e: input.tag,
		f: rows
	}) || $fg__input_tag && _patch_write($scope0_id, "xe", input.tag, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&b`)($walks)};${((_w0) => `${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	holder_default({ tag: input.on ? show_label_default : null });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);

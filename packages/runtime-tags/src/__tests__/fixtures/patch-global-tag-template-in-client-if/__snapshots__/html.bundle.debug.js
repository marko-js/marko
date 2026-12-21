// tags/show-label.marko
const $template$2 = "<i> </i>";
const $walks$2 = "D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/show-label.marko": "__tests__/tags/show-label.marko;D ;<i> </i>" });
var show_label_default = _template("__tests__/tags/show-label.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<i>${_text_mark($scope0_id, "#text/0", $global$1.label, 1, 4, 0)}</i>`);
	_fill_global_subscribe("__tests__/tags/show-label.marko/global/$global_label#0", $scope0_id);
	_scope($scope0_id, {}, "__tests__/tags/show-label.marko", 0);
});

// tags/holder.marko
const $template$1 = "<button></button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/tags/holder.marko/effect#0"]];
_shells({ "__tests__/tags/holder.marko": "__tests__/tags/holder.marko !__tests__/tags/holder.marko/effect#0; b%;<button></button><!><!>" });
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_tag = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button></button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.tag, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/holder.marko/setup/input_tag#2");
			_scope($scope1_id, {}, "__tests__/tags/holder.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/holder.marko/effect#0");
	$fg__input_tag && _patch_render($scope0_id, "__tests__/tags/holder.marko/setup/input_tag#2", "input_tag");
	_patch_let($scope0_id, "__tests__/tags/holder.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_tag: input.tag,
		open
	}, "__tests__/tags/holder.marko", 0, {
		input_tag: ["input.tag"],
		open: "1:6"
	}) || $fg__input_tag && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&b`)($walks$1)};${((_w0) => `${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	holder_default({ tag: input.on ? show_label_default : null });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);

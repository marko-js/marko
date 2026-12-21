// tags/child.marko
const $template$1 = "<div></div><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/child.marko": "__tests__/tags/child.marko; b%;<div></div><!><!>",
	"__tests__/tags/child.marko/shell#1": "__tests__/tags/child.marko/shell#1;D ;<p> </p>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_b = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}`);
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 2);
		$fg__input_items && _unfilled_if($scope0_reason, 1) && _patch_write($scope1_id, "PatchMarkedWrite:item", item, !_server_guard($scope0_reason, 2));
		const d = input.b + item;
		_html(`<p>${_text_mark($scope1_id, "#text/0", d, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_patch_render($scope1_id, "__tests__/tags/child.marko/setup/input_b+item#3", ((_filled_guard($scope0_reason, 1) ? " ^input_b" : "") + ($fg__input_items ? " item" : "")).slice(1), $scope0_reason, 0);
		_scope($scope1_id, {
			item: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 0) && item,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		}, "__tests__/tags/child.marko", "3:2", { item: "3:6" });
	}, 0, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/tags/child.marko/shell#1", $scope0_reason, 2);
	_script($scope0_id, "__tests__/tags/child.marko/effect/input_b#0", 1, $fg__input_b);
	$fg__input_b && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_b#2", "input_b");
	_scope($scope0_id, { input_b: input.b }, "__tests__/tags/child.marko", 0, { input_b: ["input.b"] }) || $fg__input_b && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=l>l</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& b`)($walks$1)};${((_w0) => `${_w0}<button class=l>l</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let list = ["p", "q"];
	_set_scope_reason(38 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	child_default({
		b: input.b,
		items: list
	});
	_patch_child_end();
	_html(`<button class=l>l</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/list#1", list);
	_scope($scope0_id, {
		list,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { list: "1:6" });
}, 1);

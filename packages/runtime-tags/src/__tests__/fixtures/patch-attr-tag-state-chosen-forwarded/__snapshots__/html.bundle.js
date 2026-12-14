// tags/inner.marko
const $template$1 = "<span><!></span>";
const $setup$2 = [[]];
_shells({ c: "c;D%;<span><!></span>" });
var inner_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<span>");
	_dynamic_tag($scope0_id, "a", input.thing, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</span>");
	_scope($scope0_id, {});
});

// tags/custom-tag.marko
const $template = /*@__PURE__*/ ((_w0) => `<div>${_w0}</div>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("D%l");
const $setup$1 = [
	[],
	[],
	["a>", $setup$2]
];
_shells({ b: [$setup$1, `;${((_w0) => `D/${_w0}&l`)("D%l")};${((_w0) => `<div>${_w0}</div>`)($template$1)}`] });
var custom_tag_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	inner_default({ thing: input.thing });
	_patch_child_end();
	_html("</div>");
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// template.marko
const $setup = [
	[],
	["a3"],
	["b>", $setup$1]
];
_shells({
	a2: "a2,Goodbye",
	a1: "a1;b%;Hello <!>",
	a: [$setup, `;${((_w0) => ` b/${_w0}&`)($walks)};${((_w0) => `<button>toggle</button>${_w0}`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_name = _client_guard($scope0_reason, 0), $wg__input_name = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_name__closures = /* @__PURE__ */ new Set();
	let on = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(2);
	let $thing;
	$thing = attrTag({ content: _content("a1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`Hello ${_text_mark($scope1_id, "a", input.name, $wg__input_name * 2, $scope0_reason, 0)}`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", $cg__input_name);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_name__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_name && "a0", $wg__input_name);
		$wg__input_name || _resume_branch($scope1_id);
	}, $scope0_id, 0) });
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	custom_tag_default({ thing: $thing });
	_patch_child_end();
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a5", on);
	_scope($scope0_id, {
		e: input.name,
		f: on,
		g: _write_if($scope0_reason, 0) && $input_name__closures,
		b: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.name, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a4", "e");
}, 1);

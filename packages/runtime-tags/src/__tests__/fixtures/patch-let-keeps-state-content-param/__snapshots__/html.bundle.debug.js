// tags/boxp.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/boxp.marko": "__tests__/tags/boxp.marko;D%;<div><!></div>" });
var boxp_default = _template("__tests__/tags/boxp.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_content__OR__input_x = _unfilled_if($scope0_reason, 0), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_x = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, { x: input.x }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	_html("</div>");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/boxp.marko/setup/input_content+input_x#0", (($fg__input_content ? " input_content" : "") + ($fg__input_x ? " input_x" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_content: _write_if($scope0_reason, 2) && $ui__input_content__OR__input_x && input.content,
		input_x: _write_if($scope0_reason, 1) && $ui__input_content__OR__input_x && input.x
	}, "__tests__/tags/boxp.marko", 0, {
		input_content: ["input.content"],
		input_x: ["input.x"]
	}) || ($fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 1)), $fg__input_x && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0 !__tests__/template.marko/effect#1",
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&`)("D%l")};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_a = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_a << 1 | $uf__input_a << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	boxp_default({
		x: input.a,
		content: _content_resume("__tests__/template.marko/content#0", ({ x }) => {
			_scope_reason();
			const $scope1_id = _scope_id();
			let l = String(x);
			_html(`<button>${_text_mark($scope1_id, "#text/1", l)}</button>${_el_mark($scope1_id, "#button/0")}`);
			_script($scope1_id, "__tests__/template.marko/effect#1");
			_patch_let($scope1_id, "__tests__/template.marko/fill/l#2", l);
			_scope($scope1_id, { l }, "__tests__/template.marko", "1:2", { l: "2:8" });
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);

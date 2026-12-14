// v:template.marko.css
var v_template_marko_default = "\n    .box { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19tag-19dynamic-19define-19dynamic-19tag-1btemplate-1amarko_0); }\n  ";

// template.marko
const $template = "<!><!><span>after</span>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content PatchStyleShell:=#style/0; ;<style></style><div class=box>Hi</div>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><span>after</span>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show__OR__input_color = _unfilled_if($scope0_reason, 0), $fg__input_show = _filled_guard($scope0_reason, 1), $fg__input_color = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const Box = { content: _content_resume("__tests__/template.marko_1*content", ({ color }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`${_style_html(`${_escape_style_value(color, $scope1_id, "#style/0", "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19tag-19dynamic-19define-19dynamic-19tag-1btemplate-1amarko_0", 4, 0)};`)}${_el_mark($scope1_id, "#style/0")}<div class=box>Hi</div>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "1:2");
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.show ? Box : null, { color: input.color }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("<span>after</span>");
	$ui__input_show__OR__input_color && _patch_write($scope0_id, "PatchWrite:Box", Box, 1);
	_patch_render($scope0_id, "__tests__/template.marko_0_input_show#3_input_color#4_Box#5/setup", (($fg__input_show ? " input_show" : "") + ($fg__input_color ? " input_color" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_show: _write_if($scope0_reason, 2) && $ui__input_show__OR__input_color && input.show,
		input_color: _write_if($scope0_reason, 1) && $ui__input_show__OR__input_color && input.color,
		Box: $ui__input_show__OR__input_color && Box
	}, "__tests__/template.marko", 0, {
		input_show: ["input.show"],
		input_color: ["input.color"],
		Box: "1:9"
	}) || ($fg__input_show && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 1)), $fg__input_color && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_color", input.color, !_server_guard($scope0_reason, 2)));
}, 1);

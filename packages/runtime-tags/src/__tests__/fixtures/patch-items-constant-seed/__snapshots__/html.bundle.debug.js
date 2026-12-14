// tags/card/index.marko
const $template$1 = "<section></section>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/card/index.marko": "__tests__/tags/card/index.marko; ;<section></section>",
	"__tests__/tags/card/index.marko_1*shell": "__tests__/tags/card/index.marko_1*shell; D ;<h2 class=title style=display:block> </h2>"
});
var card_default = _template("__tests__/tags/card/index.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $fg__input_on = _filled_guard($scope0_reason, 3), $fg__input_color = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 2), $fg__input_note = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	_html("<section>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<h2${_attr_class_items("title", { on: input.on }, $scope1_id, "#h2/0", $scope0_reason, 3)}${_attr_style_items("display:block", { color: input.color }, $scope1_id, "#h2/0", $scope0_reason, 4)}>${_text_mark($scope1_id, "#text/1", input.note, _write_guard($scope0_reason, 5), $scope0_reason, 5)}</h2>${_el_mark($scope1_id, "#h2/0", _write_guard($scope0_reason, 0))}`);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/tags/card/index.marko_1_input_on#0:4/setup");
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "__tests__/tags/card/index.marko_1_input_color#0:5/setup");
			_client_guard($scope0_reason, 5) && _patch_render($scope1_id, "__tests__/tags/card/index.marko_1_input_note#0:6/setup");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/card/index.marko", "2:4");
			return 0;
		}
	}, $scope0_id, "#section/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/tags/card/index.marko_1*shell"], $scope0_reason, 2);
	_html(`</section>${_el_mark($scope0_id, "#section/0", $wg__input_show)}`);
	$fg__input_on && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/card/index.marko_1_input_on#0:4/setup", "input_on");
	$fg__input_color && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/card/index.marko_1_input_color#0:5/setup", "input_color");
	$fg__input_note && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/card/index.marko_1_input_note#0:6/setup", "input_note");
	_scope($scope0_id, {
		input_on: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.on,
		input_color: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.color,
		input_note: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 5)) && input.note
	}, "__tests__/tags/card/index.marko", 0, {
		input_on: ["input.on"],
		input_color: ["input.color"],
		input_note: ["input.note"]
	}) || ($fg__input_on && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 3)), $fg__input_color && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_color", input.color, !_server_guard($scope0_reason, 4)), $fg__input_note && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 5)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}</main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)(" b");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D/${_w0}&l`)(" b")};${((_w0) => `<main>${_w0}</main>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_note = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<main>");
	_set_scope_reason($uf__input_note << 3 | _updates_from($scope0_reason, 0) << 5 | $uf__input_note << 11);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	card_default({
		show: input.show,
		on: true,
		color: "red",
		note: input.note
	});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);

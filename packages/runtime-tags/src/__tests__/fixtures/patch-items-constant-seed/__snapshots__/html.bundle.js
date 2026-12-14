// tags/card/index.marko
const $template = "<section></section>";
const $setup$1 = [[]];
_shells({
	b: "b; ;<section></section>",
	b3: "b3; D ;<h2 class=title style=display:block> </h2>"
});
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $fg__input_on = _filled_guard($scope0_reason, 3), $fg__input_color = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 2), $fg__input_note = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	_html("<section>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<h2${_attr_class_items("title", { on: input.on }, $scope1_id, "a", $scope0_reason, 3)}${_attr_style_items("display:block", { color: input.color }, $scope1_id, "a", $scope0_reason, 4)}>${_text_mark($scope1_id, "b", input.note, _write_guard($scope0_reason, 5), $scope0_reason, 5)}</h2>${_el_mark($scope1_id, "a", _write_guard($scope0_reason, 0))}`);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "b0");
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "b1");
			_client_guard($scope0_reason, 5) && _patch_render($scope1_id, "b2");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_show, 1, 0, 0, ["b3"], $scope0_reason, 2);
	_html(`</section>${_el_mark($scope0_id, "a", $wg__input_show)}`);
	$fg__input_on && $cg__input_show && _patch_render($scope0_id, "b0", "e");
	$fg__input_color && $cg__input_show && _patch_render($scope0_id, "b1", "f");
	$fg__input_note && $cg__input_show && _patch_render($scope0_id, "b2", "g");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.on,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.color,
		g: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 5)) && input.note
	}) || ($fg__input_on && $ui__input_show && _patch_write($scope0_id, "xe", input.on, !_server_guard($scope0_reason, 3)), $fg__input_color && $ui__input_show && _patch_write($scope0_id, "xf", input.color, !_server_guard($scope0_reason, 4)), $fg__input_note && $ui__input_show && _patch_write($scope0_id, "xg", input.note, !_server_guard($scope0_reason, 5)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D/${_w0}&l`)(" b")};${((_w0) => `<main>${_w0}</main>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_note = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<main>");
	_set_scope_reason($uf__input_note << 3 | _updates_from($scope0_reason, 0) << 5 | $uf__input_note << 11);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	card_default({
		show: input.show,
		on: true,
		color: "red",
		note: input.note
	});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);

// tags/card.marko
_shells({ b: "b !b0; b%;<button>toggle</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "b0");
	$fg__input_content && _patch_render($scope0_id, "b2", "e");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		e: input.content,
		f: open
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// tags/note.marko
_shells({ c: "c,<p>note</p>" });
var note_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	_html("<p>note</p>");
});

// template.marko
_shells({
	a1: "a1",
	a: "a;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_unit = _client_guard($scope0_reason, 1), $wg__input_unit = _write_guard($scope0_reason, 1), $wi__input_unit__OR__input_card = _write_if($scope0_reason, 0), $ui__input_unit = _unfilled_if($scope0_reason, 1), $ui__input_card = _unfilled_if($scope0_reason, 2), $ui__input_unit__OR__input_card = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_unit__closures = /* @__PURE__ */ new Set();
	const names = {
		kg: "Kilos",
		lb: "Pounds"
	};
	const label = _resume_scoped((unit) => names[unit], "a0", $scope0_id);
	const Units = { content: _content_resume("a1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", label(input.unit), $wg__input_unit, $scope0_reason, 1)}</b>`);
		!_client_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "wg", label);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a2");
		$cg__input_unit && _patch_render($scope1_id, "a5");
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_unit__closures, _scope($scope1_id, { _: $wi__input_unit__OR__input_card && _scope_with_id($scope0_id) }), $cg__input_unit && "a2", $wg__input_unit);
		$wg__input_unit || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.unit) && _patch_subscribers($scope0_id, "a4", "d"), _patch_write($scope0_id, "wg", label)), {
		g: label,
		d: input.unit
	})]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.card ? card_default : note_default, { content: Units.content }, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	$ui__input_unit__OR__input_card && _patch_write($scope0_id, "wf", names, 1);
	$ui__input_unit__OR__input_card && _patch_write($scope0_id, "wg", label, 1);
	$ui__input_card && _patch_write($scope0_id, "wi", Units.content, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "a3");
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && ($ui__input_card || $ui__input_unit) && input.unit,
		f: $wi__input_unit__OR__input_card && names,
		g: ($ui__input_unit__OR__input_card || $ui__input_unit) && label,
		i: $ui__input_card && Units.content,
		k: _write_if($scope0_reason, 1) && $input_unit__closures
	}) || _filled_guard($scope0_reason, 1) && $ui__input_card && _patch_write($scope0_id, "xd", input.unit, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a4", "d");
}, 1);

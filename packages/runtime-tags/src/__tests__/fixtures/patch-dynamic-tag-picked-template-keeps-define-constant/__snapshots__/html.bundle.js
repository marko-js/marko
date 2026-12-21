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
	a: "a;b%;<!><!><!>",
	a3: "a3;D ;<b> </b>"
});
function $format(unit) {
	return unit.toUpperCase();
}
_resume("a0", $format);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_card = _client_guard($scope0_reason, 0), $wi__input_card = _write_if($scope0_reason, 0), $ui__input_card = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const units = ["kg", "lb"];
	const format = $format;
	const Units = { content: _content_resume("a1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_for_of(units, (unit) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", format(unit), 0, 0, 0)}</b>`);
			!$cg__input_card && _unfilled_if() && _patch_write($scope0_id, "wf", format);
			_scope($scope2_id, { _: $wi__input_card && _scope_with_id($scope1_id) });
		}, 0, $scope1_id, "a", 1, 1, 1, 0, 0, "a3", 0, 0);
		!$cg__input_card && _unfilled_if() && _patch_write($scope0_id, "we", units);
		_scope($scope1_id, { _: $wi__input_card && _scope_with_id($scope0_id) });
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_patch_write($scope0_id, "we", units), _patch_write($scope0_id, "wf", format)), {
		f: format,
		e: units
	})]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.card ? card_default : note_default, { content: Units.content }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	$ui__input_card && _patch_write($scope0_id, "we", units, 1);
	$ui__input_card && _patch_write($scope0_id, "wf", format, 1);
	$ui__input_card && _patch_write($scope0_id, "wh", Units.content, 1);
	$cg__input_card && _patch_render($scope0_id, "a2");
	_scope($scope0_id, {
		e: $ui__input_card && units,
		f: $ui__input_card && format,
		h: $ui__input_card && Units.content
	});
}, 1);

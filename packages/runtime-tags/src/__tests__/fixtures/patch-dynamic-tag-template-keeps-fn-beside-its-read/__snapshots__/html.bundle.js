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
	const $scope0_reason = _scope_reason(), $wg__input_name = _write_guard($scope0_reason, 1), $cg__input_name = _client_guard($scope0_reason, 1), $ui__input_card = _unfilled_if($scope0_reason, 2), $ui__input_name2 = _unfilled_if($scope0_reason, 1), $wi__input_card = _write_if($scope0_reason, 2), $sg__input_name = _server_guard($scope0_reason, 1), $fg__input_name = _filled_guard($scope0_reason, 1), $wi__input_name = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_name__closures = /* @__PURE__ */ new Set();
	const $greet2__closures = /* @__PURE__ */ new Set();
	$fg__input_name && $ui__input_card && _patch_write($scope0_id, "xd", input.name, !$sg__input_name) && _patch_subscribers($scope0_id, "a5", "d");
	const greet = _bind_resume(() => `Hi ${input.name}`, "a0", $scope0_id);
	const Hello = { content: _content_resume("a1", () => {
		const $scope1_id = _scope_id(), $ui__input_name = _unfilled_if($scope0_reason, 1);
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", greet(), $wg__input_name, $scope0_reason, 1)}</b> <i>${_text_mark($scope1_id, "b", input.name, $wg__input_name, $scope0_reason, 1)}</i>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a2", $cg__input_name);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a3", $cg__input_name);
		_subscribe($ui__input_name && $greet2__closures, _subscribe($ui__input_name && $input_name__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_name && "a2", $wg__input_name), $cg__input_name && "a3", $wg__input_name);
		$wg__input_name || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.name) && _patch_subscribers($scope0_id, "a5", "d"), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", greet) && _patch_subscribers($scope0_id, "a6", "f")), {
		f: greet,
		d: input.name
	})]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.card ? card_default : note_default, { content: Hello.content }, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	$ui__input_card && _patch_write($scope0_id, "wh", Hello.content, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "a4");
	_scope($scope0_id, {
		d: $wi__input_card && ($ui__input_card || $ui__input_name2) && input.name,
		f: $wi__input_card && ($ui__input_card || $ui__input_name2) && greet,
		h: $ui__input_card && Hello.content,
		j: $wi__input_name && $input_name__closures,
		k: $wi__input_name && $greet2__closures
	}) || $fg__input_name && $ui__input_card && _patch_write($scope0_id, "xf", greet, !$sg__input_name) && _patch_subscribers($scope0_id, "a6", "f");
}, 1);

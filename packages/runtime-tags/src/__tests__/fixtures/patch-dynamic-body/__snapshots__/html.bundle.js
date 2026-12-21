// box-a.marko
_shells({ a: "a;D%;<div class=a><!></div>" });
var box_a_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div class=a>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// box-b.marko
_shells({ b: "b;D%;<p class=b><!></p>" });
var box_b_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<p class=b>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</p>");
	_scope($scope0_id, {});
});

// template.marko
_shells({
	c0: "c0; ; ",
	c: "c;D%;<main><!></main>"
});
var template_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_text = _client_guard($scope0_reason, 2), $wg__input_text = _write_guard($scope0_reason, 2), $ui__input_mode = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_text__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.mode === "a" ? box_a_default : box_b_default, {}, 2, _content("c0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(_text_mark($scope1_id, "a", input.text, $wg__input_text, $scope0_reason, 2));
		$cg__input_text && _patch_render($scope1_id, "c1");
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_text__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_text && "c1", $wg__input_text);
		$wg__input_text || _resume_branch($scope1_id);
	}, $scope0_id, 0), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html("</main>");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_mode || _unfilled_if($scope0_reason, 2)) && input.text,
		f: _write_if($scope0_reason, 2) && $input_text__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_mode && _patch_write($scope0_id, "xe", input.text, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "c2", "e");
}, 1);

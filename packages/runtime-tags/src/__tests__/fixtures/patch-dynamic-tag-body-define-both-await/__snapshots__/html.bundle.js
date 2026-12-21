// tags/card.marko
_shells({ b: "b !b0; b%;<button class=toggle>toggle</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b2");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "b0");
	$fg__input_content && _patch_render($scope0_id, "b2", "e");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		e: input.content,
		f: open
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $Body_content__walks = "b%c";
const $Body_content__template = "<!><!><!>";
const $setup = [["a>", ["Pb", "a5"]]];
_shells({
	a5: `a5 >a>;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Body_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Body_content__template)}`,
	a2: "a2",
	a: [$setup, `;${((_w0) => `E/${_w0}&l%l`)($Body_content__walks)};${((_w0) => `<main><section>${_w0}</section><!></main>`)($Body_content__template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $cg__input_on = _client_guard($scope0_reason, 1), $wg__input_on = _write_guard($scope0_reason, 1), $wi__input_on__OR__input_note = _write_if($scope0_reason, 0), $ui__input_on = _unfilled_if($scope0_reason, 1), $wi__input_on = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const $input_on__closures = /* @__PURE__ */ new Set();
	const Body = { content: _content("a0", () => {
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		_scope_reason();
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.on ? card_default : "div", {}, 2, _content_resume("a2", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_html(`<em>${_text_mark($scope2_id, "a", input.note, $wg__input_note, $scope0_reason, 2)}</em>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a3", $cg__input_note);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope2_id, { _: $wi__input_on__OR__input_note && _scope_with_id($scope1_id) }), $cg__input_note && "a3", $wg__input_note);
			$wg__input_note || _resume_branch($scope2_id);
		}, $scope1_id, ($scope) => [$scope && ($scope1_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.note) && _patch_subscribers($scope0_id, "a4", "f"), { f: input.note }), $scope && { _: $scope($scope0_id) }]), 0, $wg__input_on, $scope0_reason, 1);
		$cg__input_on && _patch_render($scope1_id, "a1");
		$wi__input_on__OR__input_note && _subscribe(_unfilled_if($scope0_reason, 1) && $input_on__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_on && "a1", $wg__input_on);
		$wg__input_on || $wi__input_on__OR__input_note && _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<main><section>");
	const $childScope = _peek_scope_id($scope0_id, "a", 1);
	Body.content({});
	_patch_child_end();
	_html("</section>");
	_await($scope0_id, "b", input.v, (v) => {
		const $scope3_id = _scope_id();
		const $childScope2 = _peek_scope_id($scope3_id, "a", 2, 0, $scope0_id);
		Body.content({});
		_patch_child_end($childScope2, $scope0_id);
		_scope($scope3_id, { a: _existing_scope($childScope2) });
	}, 1, 0, 1, $scope0_reason, 3);
	_html("</main>");
	_scope($scope0_id, {
		f: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && input.note,
		i: _write_if($scope0_reason, 2) && $input_note__closures,
		h: $wi__input_on && $input_on__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope0_id, "xf", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a4", "f");
}, 1);

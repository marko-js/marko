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
const $Tree_content__walks = "D l%c";
const $Tree_content__template = "<em> </em><!><!>";
_shells({
	a3: "a3 >>>a>",
	a: `a a>;${((_w0) => `D/${_w0}&l`)($Tree_content__walks)};${((_w0) => `<main>${_w0}</main>`)($Tree_content__template)}`,
	a6: "a6;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_on = _client_guard($scope0_reason, 2), $wg__input_on = _write_guard($scope0_reason, 2), $wi__input_on = _write_if($scope0_reason, 2), $cg__input_note = _client_guard($scope0_reason, 1), $wg__input_note = _write_guard($scope0_reason, 1), $ui__input_on2 = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_on__closures = /* @__PURE__ */ new Set();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const Tree = { content: _content("a0", ({ depth }) => {
		const $scope1_id = _scope_id(), $scope1_page = _page_render(), $ui__input_on = _unfilled_if($scope0_reason, 2);
		const $scope1_reason = _scope_reason();
		_html(`<em>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 1)}</em>`);
		_if(() => {
			if (depth) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.on ? card_default : "div", {}, 10, _content_resume("a3", () => {
					const $scope3_id = _scope_id();
					_scope_reason();
					_set_scope_reason(0);
					const $childScope = _peek_scope_id($scope3_id, "a", 0, 0, $scope0_id);
					Tree.content({ depth: depth - 1 });
					_patch_child_end($childScope, $scope0_id);
					_unfilled_if($scope1_reason, 0) && _patch_subscribe($scope3_id, "a4");
					_scope($scope3_id, {
						_: $wi__input_on && _scope_with_id($scope2_id),
						a: _existing_scope($childScope)
					});
				}, $scope2_id, ($scope) => [
					$scope && ($scope1_page || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.note) && _patch_subscribers($scope0_id, "a5", "d"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.on) && _patch_subscribers($scope0_id, "a7", "e")), {
						e: input.on,
						d: input.note
					}),
					$scope && ($scope1_page || _filled_guard($scope1_reason, 0) && _patch_write($scope1_id, "xe", depth) && _patch_subscribers($scope1_id, "a8", "e"), {
						e: depth,
						_: $scope($scope0_id)
					}),
					$scope && { _: $scope($scope1_id) }
				]), 0, $wg__input_on, $scope0_reason, 2);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a2", $cg__input_on);
				$wi__input_on && _subscribe(_unfilled_if($scope0_reason, 2) && $input_on__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_on && "a2", $wg__input_on);
				return 0;
			}
		}, $scope1_id, "b", 1, 0, 1, 0, 0, ["a6"], $scope1_reason, 0);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_note__closures, _scope($scope1_id, {
			e: $wi__input_on && $ui__input_on && depth,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		}), $cg__input_note && "a1", $wg__input_note) || _filled_guard($scope1_reason, 0) && $ui__input_on && _patch_write($scope1_id, "xe", depth, 1) && _patch_subscribers($scope1_id, "a8", "e");
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<main>");
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "a", 2);
	Tree.content({ depth: 1 });
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, {
		d: $wi__input_on && ($ui__input_on2 || _unfilled_if($scope0_reason, 1)) && input.note,
		g: $wi__input_on && $input_on__closures,
		f: _write_if($scope0_reason, 1) && $input_note__closures,
		a: _existing_scope($childScope2)
	}) || _filled_guard($scope0_reason, 1) && $ui__input_on2 && _patch_write($scope0_id, "xd", input.note, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a5", "d");
}, 1);

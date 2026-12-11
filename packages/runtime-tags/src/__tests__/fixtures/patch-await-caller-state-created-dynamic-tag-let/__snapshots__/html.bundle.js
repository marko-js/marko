// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b6"]]];
_shells({
	b0: "b0 !b1",
	b6: "b6;b%;<!><!><!>",
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 1), $cg__input_tag = _client_guard($scope0_reason, 2), $wg__input_tag = _write_guard($scope0_reason, 2), $wi__input_promise__OR__input_tag = _write_if($scope0_reason, 0), $wi__input_tag = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_tag__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id(), $ui__input_tag = _unfilled_if($scope0_reason, 2);
		const $await_content__x__closures = /* @__PURE__ */ new Set();
		_dynamic_tag($scope1_id, "a", input.tag, {}, 2, _content_resume("b0", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			let m = x;
			_html(`<button class=m>${_text_mark($scope2_id, "b", m)}</button>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "b1");
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b2", $cg__input_promise);
			_filled_guard($scope0_reason, 1) && _patch_let($scope2_id, "b3", m);
			_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__x__closures, _scope($scope2_id, {
				c: m,
				_: $wi__input_promise__OR__input_tag && _scope_with_id($scope1_id)
			}), $cg__input_promise && "b2");
		}, $scope1_id, ($scope) => $scope0_page ? [{ c: x }] : []), 0, $wg__input_tag, $scope0_reason, 2, 0, void 0, 0, 0, "b0");
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b4", $cg__input_tag);
		$wi__input_promise__OR__input_tag && _subscribe($ui__input_tag && $input_tag__closures, _scope($scope1_id, {
			c: $wi__input_tag && ($ui__input_tag || _unfilled_if($scope0_reason, 1)) && x,
			g: _write_if($scope0_reason, 1) && $await_content__x__closures
		}), $cg__input_tag && "b4", $wg__input_tag);
		_filled_guard($scope0_reason, 1) && (_client_branch_if("b0", $scope1_id) || $ui__input_tag) && _patch_write($scope1_id, "xc", x, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope1_id, "b5", "c");
		$wg__input_tag || $wi__input_promise__OR__input_tag && _resume_branch($scope1_id);
	}, 1, 0, 1, 1, $scope0_reason, 1);
	_scope($scope0_id, { f: $wi__input_tag && _unfilled_if($scope0_reason, 2) && $input_tag__closures });
});

// template.marko
_shells({
	a: "a !;b%;<!><!><!>",
	a1: [[
		["a3"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_tag = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(14 | _updates_from($scope0_reason, 2) << 5);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: p,
				tag: input.tag
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	$fg__input_tag && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a0", "f");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a2", p);
	_scope($scope0_id, {
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.tag,
		g: $wi__input_show && p
	}) || $fg__input_tag && $ui__input_show && _patch_write($scope0_id, "xf", input.tag, !_server_guard($scope0_reason, 2));
}, 1);

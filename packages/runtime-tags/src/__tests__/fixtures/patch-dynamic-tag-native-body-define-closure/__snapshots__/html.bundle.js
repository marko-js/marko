// tags/fold.marko
const $template = "<!><!><!>";
const $setup = [[]];
_shells({
	b0: "b0;b%;<!><!><!>",
	b: "b;b%;<!><!><!>"
});
var fold_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 2), $wg__input_content = _write_guard($scope0_reason, 2), $wi__input_as__OR__input_content = _write_if($scope0_reason, 0), $ui__input_as = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_content__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.as || "div", {}, 10, _content_resume("b0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_dynamic_tag($scope1_id, "a", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b1", $cg__input_content);
		$wi__input_as__OR__input_content && _subscribe(_unfilled_if($scope0_reason, 2) && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_content && "b1", $wg__input_content);
		$wg__input_content || $wi__input_as__OR__input_content && _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.content) && _patch_subscribers($scope0_id, "b2", "e"), { e: input.content })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_as || _unfilled_if($scope0_reason, 2)) && input.content,
		f: _write_if($scope0_reason, 2) && $input_content__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_as && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "b2", "e");
});

// template.marko
_shells({
	a0: "a0 !a1; D ;<button> </button>",
	a: "a;b%;<!><!><!>",
	a3: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`],
	a4: "a4,<p>none</p>"
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const filters = $global().data.filters;
	_if(() => {
		if (!filters) {
			const $scope3_id = _scope_id();
			_html("<p>none</p>");
			_scope($scope3_id, {});
			return 0;
		} else {
			const $scope1_id = _scope_id();
			const Body = { content: _content("a0", () => {
				const $scope2_id = _scope_id();
				_scope_reason();
				_html(`<button>${_text_mark($scope2_id, "b", filters.on, 1, 4, 0)}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "a1");
				_scope($scope2_id, { _: _scope_with_id($scope1_id) });
			}, $scope1_id, 0) };
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			fold_default({ content: Body });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 1;
		}
	}, $scope0_id, "a", 1, $scope0_page, 1, 0, 0, ["a4", "a3"]);
	_fill_global_subscribe("a2", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "wc", filters?.on, 1);
	_scope($scope0_id, {
		b: filters,
		c: _unfilled_if() && filters?.on
	}) || _patch_write($scope0_id, "xb", filters);
}, 1);

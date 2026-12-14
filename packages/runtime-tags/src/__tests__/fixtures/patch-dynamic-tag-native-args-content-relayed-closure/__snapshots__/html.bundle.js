// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $setup$1 = [[]];
_shells({ c: "c;b%;<!><!><!>" });
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_as__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.as || "div", [{ content: input.content }], 1, 0, 1, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "c0", (($fg__input_as ? " d" : "") + ($fg__input_content ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_as__OR__input_content && input.as,
		e: _write_if($scope0_reason, 1) && $ui__input_as__OR__input_content && input.content
	}) || ($fg__input_as && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.as, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2)));
});

// tags/relay.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	b1: "b1;b%;<!><!><!>",
	b: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var relay_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 0), $wg__input_content = _write_guard($scope0_reason, 0), $wi__input_content = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_content__closures = /* @__PURE__ */ new Set();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 1);
	wrap_default({ content: _content("b1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "a", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 0);
		$cg__input_content && _patch_render($scope1_id, "b0");
		$wi__input_content && _subscribe(_unfilled_if($scope0_reason, 0) && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_content && "b0", $wg__input_content);
	}, $scope0_id, 0) });
	_patch_child_end();
	_scope($scope0_id, {
		e: $wi__input_content && $input_content__closures,
		a: _existing_scope($childScope)
	});
});

// template.marko
_shells({
	a1: "a1 !a0; D ;<button> </button>",
	a: "a;b%;<!><!><!>",
	a3: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`],
	a2: "a2,<p>none</p>"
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
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			relay_default({ content: _content("a1", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<button>${_text_mark($scope2_id, "b", filters.on, 1, 4, 0)}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "a0");
				_scope($scope2_id, { _: _scope_with_id($scope1_id) });
			}, $scope1_id, 0) });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 1;
		}
	}, $scope0_id, "a", 1, $scope0_page, 1, 0, 0, ["a2", "a3"]);
	_fill_global_subscribe("a4", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "wc", filters?.on, 1);
	_scope($scope0_id, {
		b: filters,
		c: _unfilled_if() && filters?.on
	}) || _patch_write($scope0_id, "xb", filters);
}, 1);

// template.marko
const $Row_content__walks = "b%c";
const $Row_content__template = "<!><!><!>";
_shells({
	a3: "a3",
	a4: "a4;D ;<span> </span>",
	a: "a !a8;b%b ;<!><!><button class=bump>bump</button>",
	a6: [[[[
		">a>Ta",
		"a4",
		"a3"
	], "a10"]], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Row_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Row_content__template)}`]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const filters = $global().data.filters;
	let x = "1";
	const Row = { content: _content("a5", ({ x }) => {
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		const $Row_content__x__closures = /* @__PURE__ */ new Set();
		const $scope1_reason = _scope_reason(), $wi__x = _write_if($scope1_reason, 0);
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "a", filters.label + x, 1, 6, 0)}</span>`);
			_unfilled_if() && _patch_subscribe($scope2_id, "a0", 0, 1);
			_unfilled_if($scope1_reason, 0) && _patch_subscribe($scope2_id, "a1");
			_patch_render($scope2_id, "a2", "^^d", 6, 0);
			_subscribe($Row_content__x__closures, _scope($scope2_id, { _: ($scope1_page && _unfilled_if() || $wi__x) && _scope_with_id($scope1_id) }), "a1");
		}, void 0, () => {
			_scope_reason();
			_scope_id();
			_html("x");
		}, 0, "a3", "a4");
		_patch_write($scope1_id, "wd", x, 1);
		_scope($scope1_id, {
			d: ($scope1_page && _unfilled_if() || $wi__x) && x,
			_: ($scope1_page && _unfilled_if() || $wi__x) && _scope_with_id($scope0_id),
			i: $wi__x && $Row_content__x__closures
		});
	}, $scope0_id) };
	_if(() => {
		if (filters.show) {
			const $scope3_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope3_id, "a", 0, 0, $scope0_id);
			Row.content({ x });
			_patch_child_end($childScope, $scope0_id);
			_scope($scope3_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, $scope0_page, 1, 0, 0, ["a6"]);
	_html(`<button class=bump>bump</button>${_el_mark($scope0_id, "b")}`);
	_fill_global_subscribe("a7", $scope0_id);
	_script($scope0_id, "a8");
	_patch_let($scope0_id, "a9", x);
	_scope($scope0_id, {
		d: filters?.label,
		f: x
	}) || _patch_write($scope0_id, "xd", filters?.label);
}, 1);

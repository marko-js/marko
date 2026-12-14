// tags/preview.marko
const $template = "<output> </output>";
const $setup = [[]];
_shells({ b: "b;D ;<output> </output>" });
var preview_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_page = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const next = input.page + 1;
	_html(`<output>${_text_mark($scope0_id, "a", $global$1.prefix + next, 1, (2 | $uf__input_page) << 1, 0)}</output>`);
	_fill_global_subscribe("b0", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_page) << 1, 0) && _patch_write($scope0_id, "we", next, 1);
	_scope($scope0_id, { e: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && next });
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: [[
		[],
		["a0"],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l")};${/*@__PURE__*/ ((_w0) => `<button>next</button>${_w0}`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let page = 1;
			_html(`<button>next</button>${_el_mark($scope1_id, "a")}`);
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "b", 0);
			preview_default({ page });
			_patch_child_end();
			_script($scope1_id, "a0");
			_patch_let($scope1_id, "a1", page);
			_scope($scope1_id, {
				c: page,
				b: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);

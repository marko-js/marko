// tags/total.marko
const $template = "<output> </output>";
const $setup = [[]];
_shells({ b: "b;D ;<output> </output>" });
var total_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_count = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<output>${_text_mark($scope0_id, "a", $global$1.prefix + input.count, 1, (2 | $uf__input_count) << 1, 0)}</output>`);
	_fill_global_subscribe("b0", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_count) << 1, 0) && _patch_write($scope0_id, "wd", input.count, 1);
	_scope($scope0_id, { d: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.count });
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: [[
		[],
		["a0"],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l")};${/*@__PURE__*/ ((_w0) => `<button>+</button>${_w0}`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = 0;
			_html(`<button>+</button>${_el_mark($scope1_id, "a")}`);
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "b", 0);
			total_default({ count });
			_patch_child_end();
			_script($scope1_id, "a0");
			_patch_let($scope1_id, "a1", count);
			_scope($scope1_id, {
				c: count,
				b: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);

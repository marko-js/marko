// tags/gm-badge/index.marko
const $template = "<p> </p>";
const $setup = [[]];
_shells({ b: "b;D ;<p> </p>" });
var gm_badge_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_value = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<p>${_text_mark($scope0_id, "a", input.value + $global$1.flag, 1, (2 | $uf__input_value) << 1, 0)}</p>`);
	_fill_global_subscribe("b0", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_value) << 1, 0) && _patch_write($scope0_id, "wd", input.value, 1);
	_scope($scope0_id, { d: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.value });
});

// template.marko
_shells({
	a: "a !a1;b%b ;<!><!><button>+</button>",
	a0: [[
		["a3"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			gm_badge_default({ value: count });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a0"], $scope0_reason, 0);
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", count);
	_scope($scope0_id, { f: count });
}, 1);

// tags/detail.marko
const $template$1 = "<button class=detail>check</button>";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0; ;<button class=detail>check</button>" });
var detail_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button class=detail>check</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { c: input }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xc", input, !_server_guard($scope0_reason, 0));
});

// tags/row.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ c: [$setup, `;${((_w0) => `/${_w0}&`)(" b")};${$template$1}`] });
var row_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_open = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_set_scope_reason((2 | $uf__input_open) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	detail_default({
		name: $global$1.user,
		open: input.open
	});
	_patch_child_end();
	_fill_global_subscribe("c0", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_open) << 1, 0) && _patch_write($scope0_id, "wd", input.open, 1);
	_scope($scope0_id, {
		d: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.open,
		a: _existing_scope($childScope)
	});
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: [[
		[],
		["a0"],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks)};${/*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let open = false;
			_html(`<button>toggle</button>${_el_mark($scope1_id, "a")}`);
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "b", 0);
			row_default({ open });
			_patch_child_end();
			_script($scope1_id, "a0");
			_patch_let($scope1_id, "a1", open);
			_scope($scope1_id, {
				c: open,
				b: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);

// tags/detail.marko
const $template$2 = "<button class=detail>check</button>";
const $walks$2 = " b";
const $setup$2 = [[], ["__tests__/tags/detail.marko/effect#0"]];
_shells({ "__tests__/tags/detail.marko": "__tests__/tags/detail.marko !__tests__/tags/detail.marko/effect#0; ;<button class=detail>check</button>" });
var detail_default = _template("__tests__/tags/detail.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button class=detail>check</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/detail.marko/effect#0");
	_scope($scope0_id, { input }, "__tests__/tags/detail.marko", 0, { input: 0 }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input", input, !_server_guard($scope0_reason, 0));
});

// tags/row.marko
const $template$1 = $template$2;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/row.marko": [$setup$1, `;${((_w0) => `/${_w0}&`)(" b")};${$template$2}`] });
var row_default = _template("__tests__/tags/row.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_open = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_set_scope_reason((2 | $uf__input_open) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	detail_default({
		name: $global$1.user,
		open: input.open
	});
	_patch_child_end();
	_fill_global_subscribe("__tests__/tags/row.marko/global/$global_user#0", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_open) << 1, 0) && _patch_write($scope0_id, "PatchWrite:input_open", input.open, 1);
	_scope($scope0_id, {
		input_open: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.open,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/row.marko", 0, { input_open: ["input.open"] });
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": [[
		[],
		["__tests__/template.marko/effect#0"],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let open = false;
			_html(`<button>toggle</button>${_el_mark($scope1_id, "#button/0")}`);
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
			row_default({ open });
			_patch_child_end();
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_patch_let($scope1_id, "__tests__/template.marko/fill/open#2", open);
			_scope($scope1_id, {
				open,
				"#childScope/1": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2", { open: "2:8" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#1"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);

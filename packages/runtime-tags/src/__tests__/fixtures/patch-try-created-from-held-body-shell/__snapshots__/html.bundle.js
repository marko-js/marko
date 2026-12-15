// tags/catcher.marko
const $template = "<!><!><!>";
const $setup = [[[
	"Ta",
	"b3",
	"b2"
]]];
_shells({
	b4: "b4;D%c%;<em><!> <!></em>",
	b2: "b2",
	b3: [[[["Pa", "b4"]]], ";b%;<!><!><!>"],
	b: [$setup, ";b%;<!><!><!>"]
});
var catcher_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", $global$1.value, (v) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", $global$1.label, 1, 4, 0)} ${_text_mark($scope3_id, "b", v, 2, 4, 0)}</em>`);
			_fill_global_subscribe("b0", $scope3_id);
			_scope($scope3_id, {});
		}, 1, 0, 1);
		_fill_global_subscribe("b1", $scope1_id);
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("<s>caught</s>");
	}, 0, "b2", "b3");
});

// template.marko
_shells({
	a: "a;b%b%;<!><!><!><!>",
	a0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`],
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.a) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			catcher_default({});
			_patch_child_end();
			_scope($scope1_id, { a: _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a0"], $scope0_reason, 1);
	_if(() => {
		if (input.b) {
			const $scope2_id = _scope_id();
			const $childScope2 = _peek_scope_id($scope2_id, "a", 1);
			catcher_default({});
			_patch_child_end();
			_scope($scope2_id, { a: _existing_scope($childScope2) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a1"], $scope0_reason, 2);
	_scope($scope0_id, {});
}, 1);

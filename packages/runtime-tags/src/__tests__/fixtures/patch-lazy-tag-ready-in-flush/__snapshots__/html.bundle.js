// child.marko
const $template = "<button><!>:<!></button>";
const $walks = " D%c%l";
const $setup$1 = [[], ["a0"]];
_shells({ a: "a !a0; D%c%;<button><!>:<!></button>" });
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "c", count, 2)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, { g: count });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush, "_a");
const $setup = [
	[[
		"Tc",
		"b5",
		"",
		"b2"
	]],
	[],
	["b>", $setup$1]
];
_shells({
	b3: "b3;D ;<em> </em>",
	b4: "b4;D ;<b> </b>",
	b5: [[
		[["Pa", "b4"], ["Pd", "b3"]],
		[],
		["c>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b%b/${_w0}&%c`)($walks)};${/*@__PURE__*/ ((_w0) => `<!><!><!>${_w0}<!><!>`)($template)}`],
	b: [$setup, `;${((_w0) => `b%b/${_w0}&%c`)($walks)};${((_w0) => `<!><!>${_w0}<!><!>`)($template)}`]
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $input_a__closures = /* @__PURE__ */ new Set();
	const $input_b__closures = /* @__PURE__ */ new Set();
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	$Child_withLoadAssets({ label: input.label });
	_patch_child_end();
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.a, (a) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", a, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</b>`);
			_scope($scope3_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 2);
		_set_scope_reason(0);
		const $childScope2 = _peek_scope_id($scope1_id, "c", 1);
		$Child_withLoadAssets({ label: "in-try" });
		_patch_child_end();
		_await($scope1_id, "d", input.b, (b) => {
			const $scope4_id = _scope_id();
			_html(`<em>${_text_mark($scope4_id, "a", b, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</em>`);
			_scope($scope4_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 3);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b0", 1);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "b1", 1);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_b__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_a__closures, _scope($scope1_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			c: _existing_scope($childScope2)
		}), _client_guard($scope0_reason, 2) && "b0", 0), _client_guard($scope0_reason, 3) && "b1", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, void 0, "b2");
	_scope($scope0_id, {
		b: _existing_scope($childScope),
		i: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_a__closures,
		j: _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_b__closures
	});
}, 1);

// tags/result.marko
const $template = "<!><!><!>";
function show(value) {
	if (!value) throw new Error("missing result");
	return value;
}
const $setup = [[[
	"Ta",
	"b2",
	"b1"
]]];
_shells({
	b3: "b3;D ;<p> </p>",
	b1: "b1",
	b2: [[[["Pa", "b3"]]], ";b%;<!><!><!>"],
	b: [$setup, ";b%;<!><!><!>"]
});
var result_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.promise, (item) => {
			const $scope3_id = _scope_id();
			_html(`<p>${_text_mark($scope3_id, "a", show(item), _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
			_scope($scope3_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b0", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "b0", 0);
		$wi__input_promise && _resume_branch($scope1_id);
	}, void 0, (error) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`caught ${_text_mark($scope2_id, "a", error.message, 2, 4, 0)}`);
		_scope($scope2_id, {});
	}, 0, "b1", "b2");
	_scope($scope0_id, { e: $wi__input_promise && _unfilled_if($scope0_reason, 0) && $input_promise__closures });
});

// template.marko
_shells({
	a: "a !a1; b%;<button>clear</button><!><!>",
	a0: [[
		["a3"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let value = input.promise;
	_html(`<button>clear</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			result_default({ promise: value });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a0"], $scope0_reason, 1);
	_script($scope0_id, "a1");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a2", value);
	_scope($scope0_id, { g: _write_if($scope0_reason, 1) && value });
}, 1);

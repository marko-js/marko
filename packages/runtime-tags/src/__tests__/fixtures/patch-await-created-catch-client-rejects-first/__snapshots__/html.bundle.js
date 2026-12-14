// tags/result.marko
const $template = "<button>next</button><!><!>";
const $walks = " b%c";
function load(id) {
	const error = new Error(id);
	return typeof document === "undefined" ? new Promise((_, reject) => setImmediate(() => setImmediate(() => reject(error)))) : Promise.reject(error);
}
const $setup = [[[
	"Tb",
	"b2",
	"b1"
]], ["b3"]];
_shells({
	b5: "b5;D ;<p> </p>",
	b1: "b1",
	b2: [[[["Pa", "b5"], "b0"]], ";b%;<!><!><!>"],
	b: [$setup, "; b%;<button>next</button><!><!>"]
});
var result_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $id__closures = /* @__PURE__ */ new Set();
	let id = "first";
	_html(`<button>next</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", load(id), (value) => {
			const $scope3_id = _scope_id();
			_html(`<p>${_text_mark($scope3_id, "a", value)}</p>`);
			_scope($scope3_id, {});
		}, 1, 1, 1);
		_subscribe($id__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "b0", 0);
		_resume_branch($scope1_id);
	}, void 0, (error) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`caught ${_text_mark($scope2_id, "a", error.message, 2, 4, 0)}`);
		_scope($scope2_id, {});
	}, 0, "b1", "b2");
	_script($scope0_id, "b3");
	_patch_let($scope0_id, "b4", id);
	_scope($scope0_id, { d: $id__closures });
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			result_default({});
			_patch_child_end();
			_scope($scope1_id, { a: _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a0"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);

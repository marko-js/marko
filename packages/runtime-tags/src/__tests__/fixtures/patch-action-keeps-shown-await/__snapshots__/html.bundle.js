// template.marko
const $setup = [[[
	"Td",
	"a13",
	"",
	"a4"
], ["Pe", "a10"]], ["a5", "a6"]];
_shells({
	a10: "a10;D ;<em> </em>",
	a11: "a11;D ;<s> </s>",
	a12: "a12;D ;<b> </b>",
	a13: [[[
		["Pa", "a12"],
		["Pb", "a11"],
		"a2",
		"a3"
	]], ";b%b%;<!><!><!><!>"],
	a: [$setup, ";D l b b%bD%;<p> </p><button>load</button><button>type</button><!><div><!></div>"]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = /* @__PURE__ */ new Set();
	const $other__closures = /* @__PURE__ */ new Set();
	let value = "first";
	let other = "first";
	let label = "idle";
	const $loadFn = _resume_scoped(function() {
		label = "loading";
		return value = new Promise((resolve) => {
			globalThis.settle = resolve;
		});
	}, "a0", $scope0_id);
	let [load] = _action($scope0_id, "a1");
	_html(`<p>${_text_mark($scope0_id, "a", label)}</p><button>load</button>${_el_mark($scope0_id, "b")}<button>type</button>${_el_mark($scope0_id, "c")}`);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", value, (v) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", v)}</b>`);
			_scope($scope3_id, {});
		}, 1, 1, 1);
		_await($scope1_id, "b", other, (v) => {
			const $scope4_id = _scope_id();
			_html(`<s>${_text_mark($scope4_id, "a", v)}</s>`);
			_scope($scope4_id, {});
		}, 1, 1, 1);
		_subscribe($other__closures, _subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a2", 0), "a3", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>placeholder</i>");
	}, void 0, "a4");
	_html("<div>");
	_await($scope0_id, "e", value, (v) => {
		const $scope5_id = _scope_id();
		_html(`<em>${_text_mark($scope5_id, "a", v)}</em>`);
		_scope($scope5_id, {});
	}, 1, 1, 1);
	_html("</div>");
	_script($scope0_id, "a5");
	_script($scope0_id, "a6");
	_patch_write($scope0_id, "wj", $loadFn, 1);
	_patch_write($scope0_id, "wl", load, 1);
	_patch_let($scope0_id, "a7", value);
	_patch_let($scope0_id, "a8", other);
	_patch_let($scope0_id, "a9", label, 1, 0, 0);
	_scope($scope0_id, {
		h: label,
		j: $loadFn,
		l: load,
		m: $value__closures,
		n: $other__closures
	});
}, 1);

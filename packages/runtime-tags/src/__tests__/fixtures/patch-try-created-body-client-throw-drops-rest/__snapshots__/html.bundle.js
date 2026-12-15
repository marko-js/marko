// tags/thrower.marko
const $template$1 = "<button>toggle</button><!><!>";
const $walks$1 = " b%c";
function boom(message) {
	throw new Error(message);
}
const $setup$1 = [[], ["c0"]];
_shells({ c: "c !c0; b%;<button>toggle</button><!><!>" });
var thrower_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html(`<p>${_escape(boom("body"))}</p>`);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_script($scope0_id, "c0");
	_patch_let($scope0_id, "c1", open);
	_scope($scope0_id, { c: open });
});

// tags/later.marko
const $template = "<button> </button>";
const $walks = " D l";
function seen(label) {
	console.log(`rendered ${label}`);
	return label;
}
const $setup = [[], ["b1"]];
_shells({ b: "b !b1; D ;<button> </button>" });
var later_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	_html(`<button>${_text_mark($scope0_id, "b", seen(String(count)))}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_script($scope0_id, "b1");
	_patch_let($scope0_id, "b2", count);
	_scope($scope0_id, { c: count });
});

// template.marko
_shells({
	a0: "a0",
	a1: [[
		[],
		[],
		["a>", $setup$1],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)($walks$1, $walks)};${/*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$1, $template)}`],
	a: "a;b%;<!><!><!>",
	a2: [[[[
		"Ta",
		"a1",
		"a0"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				thrower_default({});
				_patch_child_end();
				const $childScope2 = _peek_scope_id($scope2_id, "b", 1);
				later_default({});
				_patch_child_end();
				_scope($scope2_id, {
					a: _existing_scope($childScope),
					b: _existing_scope($childScope2)
				});
			}, void 0, (err) => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}</b>`);
				_scope($scope3_id, {});
			}, 0, "a0", "a1");
			_write_if($scope0_reason, 0) && _scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);

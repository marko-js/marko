// tags/thrower.marko
const $template$2 = "<button>toggle</button><!><!>";
const $walks$2 = " b%c";
function boom(message) {
	throw new Error(message);
}
const $setup$2 = [[], ["__tests__/tags/thrower.marko/effect#0"]];
_shells({ "__tests__/tags/thrower.marko": "__tests__/tags/thrower.marko !__tests__/tags/thrower.marko/effect#0; b%;<button>toggle</button><!><!>" });
var thrower_default = _template("__tests__/tags/thrower.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html(`<p>${_escape(boom("body"))}</p>`);
			_scope($scope1_id, {}, "__tests__/tags/thrower.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/tags/thrower.marko/effect#0");
	_patch_let($scope0_id, "__tests__/tags/thrower.marko/fill/open#1", open);
	_scope($scope0_id, { open }, "__tests__/tags/thrower.marko", 0, { open: "4:6" });
});

// tags/later.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
function seen(label) {
	console.log(`rendered ${label}`);
	return label;
}
const $setup$1 = [[], ["__tests__/tags/later.marko/effect#1"]];
_shells({ "__tests__/tags/later.marko": "__tests__/tags/later.marko !__tests__/tags/later.marko/effect#1; D ;<button> </button>" });
var later_default = _template("__tests__/tags/later.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	_html(`<button>${_text_mark($scope0_id, "#text/1", seen(String(count)))}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/later.marko/effect/count#0");
	_script($scope0_id, "__tests__/tags/later.marko/effect#1");
	_patch_let($scope0_id, "__tests__/tags/later.marko/fill/count#2", count);
	_scope($scope0_id, { count }, "__tests__/tags/later.marko", 0, { count: "5:6" });
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko/shell#2": [[
		[],
		[],
		["#childScope/0>", $setup$2],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)($walks$2, $walks$1)};${/*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$2, $template$1)}`],
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko/shell#2",
		"__tests__/template.marko/content#0"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "#text/0", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
				thrower_default({});
				_patch_child_end();
				const $childScope2 = _peek_scope_id($scope2_id, "#childScope/1", 1);
				later_default({});
				_patch_child_end();
				_scope($scope2_id, {
					"#childScope/0": _existing_scope($childScope),
					"#childScope/1": _existing_scope($childScope2)
				}, "__tests__/template.marko", "2:4");
			}, void 0, (err) => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "#text/0", err.message, 1, 4, 0)}</b>`);
				_scope($scope3_id, {}, "__tests__/template.marko", "5:6");
			}, 0, "__tests__/template.marko/content#0", "__tests__/template.marko/shell#2");
			_write_if($scope0_reason, 0) && _scope($scope1_id, {}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#1"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);

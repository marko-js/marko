// tags/thrower.marko
const $template$1 = "<button>toggle</button><!><!>";
const $walks$1 = " b%c";
function boom(message) {
	throw new Error(message);
}
const $setup$1 = [[], ["__tests__/tags/thrower.marko_0"]];
_shells({ "__tests__/tags/thrower.marko": "__tests__/tags/thrower.marko !__tests__/tags/thrower.marko_0; b%;<button>toggle</button><!><!>" });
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
	_script($scope0_id, "__tests__/tags/thrower.marko_0");
	_patch_let($scope0_id, "__tests__/tags/thrower.marko_0_open#2/fill", open);
	_scope($scope0_id, { open }, "__tests__/tags/thrower.marko", 0, { open: "4:6" });
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function log(message) {
	console.log(`render ${message}`);
	return message;
}
const $setup = [[]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content",
	"__tests__/template.marko_2*content": [[
		["__tests__/template.marko_2_outerOn#1:2/subscribe"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&D l`)($walks$1)};${/*@__PURE__*/ ((_w0) => `${_w0}<span> </span>`)($template$1)}`],
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[[[
		"PatchTryBody:#text/1",
		"__tests__/template.marko_2*content",
		"__tests__/template.marko_3*content"
	]], ["__tests__/template.marko_1"]], "; b%;<button>outer</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $if_content__outerOn__closures = new Set();
			let outerOn = true;
			_html(`<button>outer</button>${_el_mark($scope1_id, "#button/0")}`);
			_try($scope1_id, "#text/1", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
				thrower_default({});
				_patch_child_end();
				_html(`<span>${_text_mark($scope2_id, "#text/1", log(`in body ${outerOn}`))}</span>`);
				_subscribe($if_content__outerOn__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/template.marko", "8:4"), "__tests__/template.marko_2_outerOn#1:2/subscribe");
			}, void 0, (err) => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "#text/0", err.message, 1, 4, 0)}</b>`);
				_scope($scope3_id, {}, "__tests__/template.marko", "11:6");
			}, 0, "__tests__/template.marko_3*content", "__tests__/template.marko_2*content");
			_script($scope1_id, "__tests__/template.marko_1");
			_patch_let($scope1_id, "__tests__/template.marko_1_outerOn#2/fill", outerOn);
			_scope($scope1_id, {
				outerOn,
				"ClosureScopes:outerOn/3": $if_content__outerOn__closures
			}, "__tests__/template.marko", "5:2", { outerOn: "6:8" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);

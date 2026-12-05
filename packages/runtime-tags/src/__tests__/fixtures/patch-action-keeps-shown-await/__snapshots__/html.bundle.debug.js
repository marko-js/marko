// template.marko
const $template = "<p> </p><button>load</button><button>type</button><!><div><!></div>";
const $walks = "D l b b%bD%l";
const $setup = [[[
	"PatchTryBody:#text/3",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_2*content"
], ["PatchAwaitBody:#text/4", "__tests__/template.marko_5*content"]], ["__tests__/template.marko_0", "__tests__/template.marko_0_load#11"]];
_shells({
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content;D ;<em> </em>",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content;D ;<s> </s>",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<b> </b>",
	"__tests__/template.marko_1_#text#0/await": "__tests__/template.marko_1_#text#0/await;D ;<b> </b>",
	"__tests__/template.marko_1_#text#1/await": "__tests__/template.marko_1_#text#1/await;D ;<s> </s>",
	"__tests__/template.marko_1*content": [[[
		["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"],
		["PatchAwaitBody:#text/1", "__tests__/template.marko_4*content"],
		"__tests__/template.marko_1_value#0:5/subscribe",
		"__tests__/template.marko_1_other#0:6/subscribe"
	]], ";b%b%;<!><!><!><!>"],
	"__tests__/template.marko_0_#text#4/await": "__tests__/template.marko_0_#text#4/await;D ;<em> </em>",
	"__tests__/template.marko": [$setup, ";D l b b%bD%;<p> </p><button>load</button><button>type</button><!><div><!></div>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = new Set();
	const $other__closures = new Set();
	let value = "first";
	let other = "first";
	let label = "idle";
	const $loadFn = _resume_scoped(function() {
		label = "loading";
		return value = new Promise((resolve) => {
			globalThis.settle = resolve;
		});
	}, "__tests__/template.marko_0/loadFn2", $scope0_id);
	let [load] = _action($scope0_id, "__tests__/template.marko_0_$pattern#10/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", label)}</p><button>load</button>${_el_mark($scope0_id, "#button/1")}<button>type</button>${_el_mark($scope0_id, "#button/2")}`);
	_try($scope0_id, "#text/3", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", value, (v) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "#text/0", v)}</b>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "19:4");
		}, 1, 1, 1);
		_await($scope1_id, "#text/1", other, (v) => {
			const $scope4_id = _scope_id();
			_html(`<s>${_text_mark($scope4_id, "#text/0", v)}</s>`);
			_scope($scope4_id, {}, "__tests__/template.marko", "20:4");
		}, 1, 1, 1);
		_subscribe($other__closures, _subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "18:2"), "__tests__/template.marko_1_value#0:5/subscribe", 0), "__tests__/template.marko_1_other#0:6/subscribe", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<i>placeholder</i>");
	}, void 0, "__tests__/template.marko_2*content");
	_html("<div>");
	_await($scope0_id, "#text/4", value, (v) => {
		const $scope5_id = _scope_id();
		_html(`<em>${_text_mark($scope5_id, "#text/0", v)}</em>`);
		_scope($scope5_id, {}, "__tests__/template.marko", "24:4");
	}, 1, 1, 1);
	_html("</div>");
	_script($scope0_id, "__tests__/template.marko_0");
	_script($scope0_id, "__tests__/template.marko_0_load#11");
	_patch_let($scope0_id, "__tests__/template.marko_0_label#7/fill", label, 1, 0, 0);
	_scope($scope0_id, {
		label,
		$loadFn,
		load,
		"ClosureScopes:value/12": $value__closures,
		"ClosureScopes:other/13": $other__closures
	}, "__tests__/template.marko", 0, {
		label: "3:8",
		$loadFn: 0,
		load: "4:10"
	});
}, 1);

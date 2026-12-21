// tags/greet/index.marko
const $template$1 = "<span> </span>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/greet/index.marko": "^__tests__/tags/greet/index.marko;D ;<span> </span>" });
var greet_default = _template("__tests__/tags/greet/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const double = input.n * 2;
	_html(`<span>${_text_mark($scope0_id, "#text/0", $global$1.locale, 1, 4, 0)}</span>`);
	const $return = double;
	_fill_global_subscribe("__tests__/tags/greet/index.marko/global/$global_locale#0", $scope0_id);
	_scope($scope0_id, {}, "__tests__/tags/greet/index.marko", 0);
	return $return;
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<p> </p><button>+</button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D0${_w0}&D l l`)("D l");
const $setup = [
	[],
	["__tests__/template.marko/effect#1"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D0${_w0}&D l l`)("D l")};${((_w0) => `<main>${_w0}<p> </p><button>+</button></main>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	_html("<main>");
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, 1);
	let d = greet_default({ n: count });
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/d#0");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/2", d)}</p><button>+</button>${_el_mark($scope0_id, "#button/3")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#2", count);
	_scope($scope0_id, {
		count,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);

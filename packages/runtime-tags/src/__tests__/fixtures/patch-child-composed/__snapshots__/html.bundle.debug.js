// tags/relay/tags/leaf/index.marko
const $template$2 = "<b> </b><i> </i>";
const $walks$2 = "D lD l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/relay/tags/leaf/index.marko": "__tests__/tags/relay/tags/leaf/index.marko;D lD ;<b> </b><i> </i>" });
var leaf_default = _template("__tests__/tags/relay/tags/leaf/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>${_text_mark($scope0_id, "#text/0", input.text, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b><i>${_text_mark($scope0_id, "#text/1", input.note, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</i>`);
	_scope($scope0_id, {}, "__tests__/tags/relay/tags/leaf/index.marko", 0);
});

// tags/relay/index.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<section>${_w0}</section>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($walks$2);
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/relay/index.marko": [$setup$1, `;${((_w0) => `D/${_w0}&l`)($walks$2)};${((_w0) => `<section>${_w0}</section>`)($template$2)}`] });
var relay_default = _template("__tests__/tags/relay/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	leaf_default({
		text: input.label,
		note: input.qty
	});
	_patch_child_end();
	_html("</section>");
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/relay/index.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<button>+</button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}& l`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D/${_w0}& l`)($walks$1)};${((_w0) => `<main>${_w0}<button>+</button></main>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_set_scope_reason(8 | _updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	relay_default({
		label: input.title,
		qty: count
	});
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		count,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);

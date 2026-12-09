// tags/card.marko
const $template$1 = "<p><!>:<!></p>";
const $walks$1 = "D%c%l";
const $setup$2 = [[]];
_shells({ b: "b;D%c%;<p><!>:<!></p>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "a", input.opts.label.toUpperCase(), _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "b", input.title, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</p>`);
	_scope($scope0_id, {});
});

// tags/mid.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $setup$1 = [
	[],
	[],
	["a>", $setup$2]
];
_shells({ c: [$setup$1, `;${((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`] });
var mid_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	card_default({
		opts: { label: "n" + input.n },
		title: input.title
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&`)($walks)};${((_w0) => `<button class=inc>inc</button>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = input.n;
	_html(`<button class=inc>inc</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(2 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	mid_default({
		n,
		title: input.title
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a1", n);
	_scope($scope0_id, {
		g: n,
		b: _existing_scope($childScope)
	});
}, 1);

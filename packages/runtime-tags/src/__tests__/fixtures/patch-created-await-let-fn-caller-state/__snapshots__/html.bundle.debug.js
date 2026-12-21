// tags/card.marko
const $template$2 = "<button> </button>";
const $walks$2 = " D l";
const $setup$2 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0; D ;<button> </button>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let f = input.fn;
	_html(`<button>${_text_mark($scope0_id, "#text/1", f(), 1, _client_guard($scope0_reason, 0) << 1, 0)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/tags/card.marko", 0);
});

// tags/inner.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/inner.marko/shell#2": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2)};${$template$2}`],
	"__tests__/tags/inner.marko": "__tests__/tags/inner.marko;b%;<!><!><!>",
	"__tests__/tags/inner.marko/shell#1": [[[["PatchAwaitBody:#text/0", "__tests__/tags/inner.marko/shell#2"]]], ";b%;<!><!><!>"]
});
var inner_default = _template("__tests__/tags/inner.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $ui__input_label2 = _unfilled_if($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			_await($scope1_id, "#text/0", resolveAfter("v", 1), (v) => {
				const $scope2_id = _scope_id(), $ui__input_label = _unfilled_if($scope0_reason, 2);
				_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
				const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
				card_default({ fn: function() {
					return v + ":" + input.label;
				} });
				_patch_child_end();
				$ui__input_label && _patch_write($scope2_id, "PatchWrite:v", v, 1);
				_unfilled_if($scope0_reason, 2) && ($cg__input_label || $cg__input_show) && _patch_subscribe($scope2_id, "__tests__/tags/inner.marko/subscribe/input_label#0");
				$cg__input_label && _patch_render($scope2_id, "__tests__/tags/inner.marko/setup/input_label+v#4");
				_subscribe($ui__input_label && $input_label__closures, _scope($scope2_id, {
					v: $ui__input_label && v,
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/tags/inner.marko", "2:17", { v: "2:23" }), $cg__input_label && "__tests__/tags/inner.marko/subscribe/input_label#0", 0);
				_resume_branch($scope2_id);
			}, 1, 0, 0, 0, 0);
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/inner.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/tags/inner.marko/shell#1"], $scope0_reason, 1);
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 1) && ($ui__input_show || $ui__input_label2) && input.label,
		"ClosureScopes:input_label/5": _write_if($scope0_reason, 2) && ($ui__input_label2 || $ui__input_show) && $input_label__closures
	}, "__tests__/tags/inner.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/tags/inner.marko/subscribers/input_label#3", "input_label");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=label>label</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=label>label</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let label = "a";
	_html(`<button class=label>label</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(38 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	inner_default({
		show: input.show,
		label
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/label#1", label);
	_scope($scope0_id, {
		label,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { label: "1:6" });
}, 1);

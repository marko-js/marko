// card.marko
const $template$2 = "<section><em> </em><!></section>";
const $walks$2 = "E l%l";
const $setup$2 = [[]];
_shells({ "__tests__/card.marko": "__tests__/card.marko;E l%;<section><em> </em><!></section>" });
var card_default = _template("__tests__/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<section><em>${_text_mark($scope0_id, "#text/0", input.meta ? input.meta.n : "-", _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_dynamic_tag($scope0_id, "#text/1", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html("</section>");
	_scope($scope0_id, {}, "__tests__/card.marko", 0);
});

// box.marko
const $template$1 = "<article><b> </b><!></article>";
const $walks$1 = "E l%l";
const $setup$1 = [[]];
_shells({ "__tests__/box.marko": "__tests__/box.marko;E l%;<article><b> </b><!></article>" });
var box_default = _template("__tests__/box.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<article><b>${_text_mark($scope0_id, "#text/0", input.k, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
	_dynamic_tag($scope0_id, "#text/1", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html("</article>");
	_scope($scope0_id, {}, "__tests__/box.marko", 0);
});

// template.marko
const $template = "<!><!><button>+</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#3": "__tests__/template.marko/content#3; ; ",
	"__tests__/template.marko/content#1": [[
		["__tests__/template.marko/subscribe/count#2"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`],
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button>+</button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $ui__input_on = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $count__closures = new Set();
	let count = 0;
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.on ? card_default : null, {}, 10, _content("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_set_scope_reason(2);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		box_default({
			k: count,
			content: _content("__tests__/template.marko/content#3", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(_text_mark($scope2_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 2));
				$cg__input_label && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_label#4");
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id) }, "__tests__/template.marko", "5:6"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#4", $wg__input_label);
				$wg__input_label || _resume_branch($scope2_id);
			}, $scope1_id, 0)
		});
		_patch_child_end();
		_subscribe($count__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "4:4"), "__tests__/template.marko/subscribe/count#2", 0);
		_resume_branch($scope1_id);
	}, $scope0_id, 0), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#5", count);
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 1) && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && input.label,
		count,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 2) && $input_label__closures,
		"ClosureScopes:count/8": $count__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		count: "3:6"
	}) || _filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#6", "input_label");
}, 1);

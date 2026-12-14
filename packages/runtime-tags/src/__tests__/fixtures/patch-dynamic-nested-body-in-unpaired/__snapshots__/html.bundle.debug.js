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
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>+</button>`)($template$2);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$2);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content __tests__/template.marko_2_count#0:5/subscribe;%c%;<!>!<!>",
	"__tests__/template.marko_1*content": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`],
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& b`)($walks$2)};${((_w0) => `${_w0}<button>+</button>`)($template$2)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $count__closures = new Set();
	let count = 0;
	_set_scope_reason(2);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 1);
	card_default({
		meta: attrTag({ n: count }),
		content: _content("__tests__/template.marko_1*content", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			box_default({
				k: input.label,
				content: _content("__tests__/template.marko_2*content", () => {
					const $scope2_reason = _scope_reason();
					const $scope2_id = _scope_id();
					_html(`${_text_mark($scope2_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}!${_text_mark($scope2_id, "#text/1", count, 2)}`);
					$cg__input_label && _patch_render($scope2_id, "__tests__/template.marko_2_input_label#0:4/subscribe");
					_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, {
						_: _scope_with_id($scope1_id),
						"ClosureSignalIndex:input_label/6": $wi__input_label && 1
					}, "__tests__/template.marko", "6:6"), $cg__input_label && "__tests__/template.marko_2_input_label#0:4/subscribe"), "__tests__/template.marko_2_count#0:5/subscribe");
				}, $scope1_id, 0)
			});
			_patch_child_end();
			$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:4/subscribe");
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "4:4"), $cg__input_label && "__tests__/template.marko_1_input_label#0:4/subscribe", 0);
			_resume_branch($scope1_id);
		}, $scope0_id, 0)
	});
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#5/fill", count);
	_scope($scope0_id, {
		count,
		"ClosureScopes:input_label/6": $wi__input_label && _unfilled_if($scope0_reason, 0) && $input_label__closures,
		"ClosureScopes:count/7": $count__closures,
		"#childScope/0": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { count: "3:6" });
}, 1);

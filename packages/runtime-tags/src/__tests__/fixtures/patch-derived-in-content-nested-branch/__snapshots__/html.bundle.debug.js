// tags/wrapper.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrapper.marko": "__tests__/tags/wrapper.marko;D%;<div><!></div>" });
var wrapper_default = _template("__tests__/tags/wrapper.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/wrapper.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>+</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)("D%l");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& b`)("D%l")};${((_w0) => `${_w0}<button>+</button>`)($template$1)}`],
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell __tests__/template.marko_2_count#0:5/subscribe;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	const $input_label__closures = new Set();
	let count = 0;
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrapper_default({ content: _content("__tests__/template.marko_1*content", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		let $wrapper_content__label__closures;
		const label = input.label;
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "PatchMarkedWrite:label", label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope1_id, "__tests__/template.marko_1_label#1/subscribers", "label");
		_if(() => {
			if (input.label) {
				const $scope2_id = _scope_id();
				$wrapper_content__label__closures ||= new Set();
				_if(() => {
					if (count > 0 && label) {
						const $scope3_id = _scope_id();
						_html(`<p>${_text_mark($scope3_id, "#text/0", label, $wg__input_label)}</p>`);
						$cg__input_label && _patch_render($scope3_id, "__tests__/template.marko_3_label#1:1/subscribe");
						_subscribe($wi__input_label && $wrapper_content__label__closures, _scope($scope3_id, {}, "__tests__/template.marko", "5:6"), "__tests__/template.marko_3_label#1:1/subscribe", $wg__input_label);
						return 0;
					}
				}, $scope2_id, "#text/0", 1, 1, 0, 0, 1);
				_patch_render($scope2_id, "__tests__/template.marko_2_count#0:5_label#1:1/setup", _filled_guard($scope0_reason, 0) && "^label");
				_subscribe($count__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:4"), "__tests__/template.marko_2_count#0:5/subscribe");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $wg__input_label, 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 0);
		$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:4/subscribe");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {
			label,
			_: _scope_with_id($scope0_id),
			"ClosureScopes:label/8": $wi__input_label && $wrapper_content__label__closures
		}, "__tests__/template.marko", "2:2", { label: "3:10" }), $cg__input_label && "__tests__/template.marko_1_input_label#0:4/subscribe", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, $scope0_id, 0) });
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#5/fill", count);
	_scope($scope0_id, {
		count,
		"ClosureScopes:count/7": $count__closures,
		"ClosureScopes:input_label/6": $wi__input_label && _unfilled_if($scope0_reason, 0) && $input_label__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);

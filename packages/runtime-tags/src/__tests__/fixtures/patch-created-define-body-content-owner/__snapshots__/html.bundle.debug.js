// template.marko
const $Wrap_content2__walks = "D lD%l";
const $Wrap_content2__template = "<p> </p><div><!></div>";
const $template = "<!><!><button>+</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1 __tests__/template.marko/subscribe/n#4!__tests__/template.marko/effect#2; D%c%;<button><!>:<!></button>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button>+</button>",
	"__tests__/template.marko/shell#8": `__tests__/template.marko/shell#8 >#childScope/0>__tests__/template.marko/subscribe/count#6;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Wrap_content2__walks)};${$Wrap_content2__template}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let $input_label__closures;
	let count = 0;
	const Wrap = { content: _content("__tests__/template.marko/content#5", ({ content }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<p>${_text_mark($scope3_id, "#text/0", count)}</p><div>`);
		_dynamic_tag($scope3_id, "#text/1", content, {}, 2, 0, 0, 0, $scope3_reason, 0);
		_html("</div>");
		_subscribe($count__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), "__tests__/template.marko/subscribe/count#6");
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			const $if_content__n__closures = new Set();
			let n = 0;
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 1, 0, $scope0_id);
			Wrap.content({ content: _content("__tests__/template.marko/content#1", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`<button>${_text_mark($scope2_id, "#text/1", input.label, _write_guard($scope0_reason, 2), $scope0_reason, 2)}:${_text_mark($scope2_id, "#text/2", n, 2)}</button>${_el_mark($scope2_id, "#button/0")}`);
				_script($scope2_id, "__tests__/template.marko/effect#2");
				$cg__input_label && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_label#3");
				_subscribe($if_content__n__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "8:4"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#3"), "__tests__/template.marko/subscribe/n#4");
			}, $scope1_id, 0) });
			_patch_child_end($childScope, $scope0_id);
			_patch_let($scope1_id, "__tests__/template.marko/fill/n#9", n);
			_scope($scope1_id, {
				n,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"ClosureScopes:n/9": $if_content__n__closures,
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "6:2", { n: "7:8" });
			_resume_branch($scope1_id);
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#8"], $scope0_reason, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#7", count);
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		count,
		"ClosureScopes:count/8": $count__closures,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 2) && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		count: "1:6"
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#10", "input_label");
}, 1);

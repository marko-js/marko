// template.marko
const $Card_content2__walks = "D D l%l";
const $Card_content2__template = "<section><button> </button><!></section>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0;Db%;<em>static <!></em>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#4": `__tests__/template.marko/shell#4 !#childScope/0>__tests__/template.marko/effect#3;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Card_content2__walks)};${$Card_content2__template}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $wi__input_show__OR__input_label = _write_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	const Card = { content: _content("__tests__/template.marko/content#2", (input) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		let n = 0;
		_html(`<section><button>${_text_mark($scope3_id, "#text/1", n)}</button>${_el_mark($scope3_id, "#button/0")}`);
		_dynamic_tag($scope3_id, "#text/2", input.content, {}, 2, 0, 0, 0, $scope3_reason, 0);
		_html("</section>");
		_script($scope3_id, "__tests__/template.marko/effect#3");
		_patch_let($scope3_id, "__tests__/template.marko/fill/n#6", n);
		_scope($scope3_id, { n }, "__tests__/template.marko", "1:2", { n: "2:8" });
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 1);
			Card.content({ content: _content("__tests__/template.marko/content#0", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`<em>static ${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label * 2, $scope0_reason, 2)}</em>`);
				$cg__input_label && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_label#1");
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { _: $wi__input_show__OR__input_label && _scope_with_id($scope1_id) }, "__tests__/template.marko", "9:4"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#1", $wg__input_label);
				$wg__input_label || _resume_branch($scope2_id);
			}, $scope1_id, 0) });
			_patch_child_end();
			_scope($scope1_id, {
				_: $wi__input_show__OR__input_label && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "8:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#4"], $scope0_reason, 1);
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		"ClosureScopes:input_label/5": _write_if($scope0_reason, 2) && $input_label__closures
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#5", "input_label");
}, 1);

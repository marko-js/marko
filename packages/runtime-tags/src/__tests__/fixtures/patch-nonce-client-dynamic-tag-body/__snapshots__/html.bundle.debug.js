// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 !__tests__/template.marko/effect#0; b%;<button>swap</button><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $sg__input_label = _server_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			let tag = "div";
			_html(`<button>swap</button>${_el_mark($scope1_id, "#button/0")}`);
			_dynamic_tag($scope1_id, "#text/1", tag, {}, 0, _content_resume("__tests__/template.marko/content#1", () => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason();
				_html(`<script${_attr_nonce()}>window.fromTag = (window.fromTag || 0) + 1<\/script><p>${_text_mark($scope2_id, "#text/1", input.label, $wg__input_label)}</p>`);
				_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_label#2");
				_subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:6"), "__tests__/template.marko/subscribe/input_label#2", $wg__input_label);
			}, $scope1_id));
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_patch_let($scope1_id, "__tests__/template.marko/fill/tag#4", tag);
			_scope($scope1_id, {
				tag,
				_: _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "1:2", { tag: "2:8" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#3"], $scope0_reason, 0);
	_scope($scope0_id, {
		input_label: (!$sg__input_label || _unfilled_if($scope0_reason, 0) || $input_label__closures) && input.label,
		"ClosureScopes:input_label/5": $wi__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 1) && (!$sg__input_label || _unfilled_if($scope0_reason, 0) || $input_label__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#5", "input_label");
}, 1);

// template.marko
const $template = "<!><!><button>+</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1 __tests__/template.marko/subscribe/count#2",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button>+</button>",
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let count = 0;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.tag, {}, 2, _content_resume("__tests__/template.marko/content#1", () => {
				const $scope2_id = _scope_id();
				_scope_reason();
				_html(`<span${_attr("data-n", count)}>x</span>${_el_mark($scope2_id, "#span/0")}`);
				_subscribe($count__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:6"), "__tests__/template.marko/subscribe/count#2");
			}, $scope1_id), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_tag#5");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#4"], $scope0_reason, 0);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_tag && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_tag#5", "input_tag");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#3", count);
	_scope($scope0_id, {
		input_tag: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.tag,
		count,
		"ClosureScopes:count/8": $count__closures
	}, "__tests__/template.marko", 0, {
		input_tag: ["input.tag"],
		count: "1:6"
	}) || $fg__input_tag && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 1));
}, 1);

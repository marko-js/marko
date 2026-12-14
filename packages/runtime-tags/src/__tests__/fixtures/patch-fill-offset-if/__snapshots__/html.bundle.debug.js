// template.marko
const $template = "<main><h1> </h1><!><button>+</button></main>";
const $walks = "E l%b l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;E l%b ;<main><h1> </h1><!><button>+</button></main>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;b%;<!><!><!>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell __tests__/template.marko_2_count#0:9/subscribe;D ;<p> </p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 3), $cg__input_inner = _client_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $sg__input_title = _server_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1), $fg__input_inner = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_title__closures;
	const $count__closures = new Set();
	let count = 0;
	_html(`<main><h1>${_text_mark($scope0_id, "#text/0", input.heading, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_title__closures ||= new Set();
			_if(() => {
				if (input.inner) {
					const $scope2_id = _scope_id();
					_html(`<p>${_text_mark($scope2_id, "#text/0", input.title + "@" + count)}</p>`);
					_unfilled_if($scope0_reason, 3) && ($cg__input_title || $cg__input_show || $cg__input_inner) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_title#0:8/subscribe");
					_patch_render($scope2_id, "__tests__/template.marko_2_input_title#0:8_count#0:9/setup", _filled_guard($scope0_reason, 3) && "^^input_title");
					_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_title__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "5:6"), $cg__input_title && "__tests__/template.marko_2_input_title#0:8/subscribe"), "__tests__/template.marko_2_count#0:9/subscribe");
					return 0;
				}
			}, $scope1_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 2);
			$cg__input_inner && _patch_render($scope1_id, "__tests__/template.marko_1_input_inner#0:7/setup");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:4");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_inner && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_inner#0:7/setup", "input_inner");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#9/fill", count);
	_scope($scope0_id, {
		input_inner: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.inner,
		input_title: (!$sg__input_title || $ui__input_show || $input_title__closures) && input.title,
		count,
		"ClosureScopes:input_title/11": _write_if($scope0_reason, 3) && $input_title__closures,
		"ClosureScopes:count/12": $count__closures
	}, "__tests__/template.marko", 0, {
		input_inner: ["input.inner"],
		input_title: ["input.title"],
		count: "1:6"
	}) || ($fg__input_inner && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_inner", input.inner, !_server_guard($scope0_reason, 2)), _filled_guard($scope0_reason, 3) && (!$sg__input_title || $ui__input_show || $input_title__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !$sg__input_title) && ($cg__input_show || $cg__input_inner) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_title#8/subscribers", "input_title"));
}, 1);

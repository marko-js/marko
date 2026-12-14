// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;D%b ;<main><!><button>+</button></main>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;b%;<!><!><!>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell __tests__/template.marko_2_count#0:7/subscribe;D ;<p> </p>",
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell,<p>shown</p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 2), $cg__input_inner = _client_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0), $sg__input_title = _server_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 0), $fg__input_inner = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_title__closures;
	const $count__closures = new Set();
	let count = 0;
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			_html("<p>shown</p>");
			$wi__input_show && _scope($scope3_id, {}, "__tests__/template.marko", "3:4");
			return 0;
		} else {
			const $scope1_id = _scope_id();
			$input_title__closures ||= new Set();
			_if(() => {
				if (input.inner) {
					const $scope2_id = _scope_id();
					_html(`<p>${_text_mark($scope2_id, "#text/0", input.title + "@" + count)}</p>`);
					_unfilled_if($scope0_reason, 2) && ($cg__input_title || $cg__input_show || $cg__input_inner) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_title#0:6/subscribe");
					_patch_render($scope2_id, "__tests__/template.marko_2_input_title#0:6_count#0:7/setup", _filled_guard($scope0_reason, 2) && "^^input_title");
					_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_title__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:6"), $cg__input_title && "__tests__/template.marko_2_input_title#0:6/subscribe"), "__tests__/template.marko_2_count#0:7/subscribe");
					return 0;
				}
			}, $scope1_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 1);
			$cg__input_inner && _patch_render($scope1_id, "__tests__/template.marko_1_input_inner#0:5/setup");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:4");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_3*shell", "__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_inner && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_inner#0:5/setup", "input_inner");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#7/fill", count);
	_scope($scope0_id, {
		input_inner: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.inner,
		input_title: (!$sg__input_title || $ui__input_show || $input_title__closures) && input.title,
		count,
		"ClosureScopes:input_title/9": _write_if($scope0_reason, 2) && $input_title__closures,
		"ClosureScopes:count/10": $count__closures
	}, "__tests__/template.marko", 0, {
		input_inner: ["input.inner"],
		input_title: ["input.title"],
		count: "1:6"
	}) || ($fg__input_inner && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_inner", input.inner, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && (!$sg__input_title || $ui__input_show || $input_title__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !$sg__input_title) && ($cg__input_show || $cg__input_inner) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_title#6/subscribers", "input_title"));
}, 1);

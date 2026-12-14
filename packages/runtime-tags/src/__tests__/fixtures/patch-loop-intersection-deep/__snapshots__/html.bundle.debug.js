// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;D%b ;<main><!><button>+</button></main>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;b%;<!><!><!>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell __tests__/template.marko_2_count#0:7/subscribe;D ;<p> </p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_suffix = _client_guard($scope0_reason, 2), $cg__input_items = _client_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 0), $sg__input_suffix = _server_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 0), $fg__input_items = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_suffix__closures;
	const $count__closures = new Set();
	let count = 0;
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_suffix__closures ||= new Set();
			_for_of(input.items, (item) => {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "#text/0", item + ":" + input.suffix + "@" + count)}</p>`);
				_unfilled_if($scope0_reason, 2) && ($cg__input_suffix || $cg__input_show || $cg__input_items) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_suffix#0:6/subscribe");
				_patch_render($scope2_id, "__tests__/template.marko_2_input_suffix#0:6_count#0:7/setup", _filled_guard($scope0_reason, 2) && "^^input_suffix");
				_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_suffix__closures, _scope($scope2_id, {
					"#LoopKey": item,
					_: _scope_with_id($scope1_id)
				}, "__tests__/template.marko", "4:6", { "#LoopKey": "4:10" }), $cg__input_suffix && "__tests__/template.marko_2_input_suffix#0:6/subscribe"), "__tests__/template.marko_2_count#0:7/subscribe");
			}, (item) => item, $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_2*shell", $scope0_reason, 1);
			$cg__input_items && _patch_render($scope1_id, "__tests__/template.marko_1_input_items#0:5/setup");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_items && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_items#0:5/setup", "input_items");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#7/fill", count);
	_scope($scope0_id, {
		input_items: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.items,
		input_suffix: (!$sg__input_suffix || $ui__input_show || $input_suffix__closures) && input.suffix,
		count,
		"ClosureScopes:input_suffix/9": _write_if($scope0_reason, 2) && $input_suffix__closures,
		"ClosureScopes:count/10": $count__closures
	}, "__tests__/template.marko", 0, {
		input_items: ["input.items"],
		input_suffix: ["input.suffix"],
		count: "1:6"
	}) || ($fg__input_items && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_items", input.items, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && (!$sg__input_suffix || $ui__input_show || $input_suffix__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_suffix", input.suffix, !$sg__input_suffix) && ($cg__input_show || $cg__input_items) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_suffix#6/subscribers", "input_suffix"));
}, 1);

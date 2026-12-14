// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
function len(data) {
	return data.label.length;
}
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content __tests__/template.marko_2_open#0:7/subscribe!__tests__/template.marko_2;D l b%;<h2> </h2><button>log</button><!><!>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button>toggle</button><!><!>",
	"__tests__/template.marko_1*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"__tests__/template.marko_4*content"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_data = _write_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 0), $cg__input_title = _client_guard($scope0_reason, 1), $sg__input_title = _server_guard($scope0_reason, 1), $sg__input_data = _server_guard($scope0_reason, 2), $wi__input_data = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_data__closures;
	let $input_title__closures;
	const $open__closures = new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_data__closures ||= new Set();
			$input_title__closures ||= new Set();
			_try($scope1_id, "#text/0", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`<h2>${_text_mark($scope2_id, "#text/0", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h2><button>log</button>${_el_mark($scope2_id, "#button/1")}`);
				_if(() => {
					if (open) {
						const $scope3_id = _scope_id();
						_html(`<p>${_text_mark($scope3_id, "#text/0", len(input.data), $wg__input_data)}</p>`);
						_client_guard($scope0_reason, 2) && _patch_render($scope3_id, "__tests__/template.marko_3_input_data#0:6/subscribe");
						_subscribe($wi__input_data && $input_data__closures, _scope($scope3_id, {}, "__tests__/template.marko", "10:6"), "__tests__/template.marko_3_input_data#0:6/subscribe", $wg__input_data);
						return 0;
					}
				}, $scope2_id, "#text/2", 1, 1, 0, 0, 1);
				_script($scope2_id, "__tests__/template.marko_2");
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_title#0:5/subscribe", $cg__input_title);
				_subscribe($open__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_title__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:4"), $cg__input_title && "__tests__/template.marko_2_input_title#0:5/subscribe"), "__tests__/template.marko_2_open#0:7/subscribe");
			}, void 0, () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html("caught");
			}, 0, "__tests__/template.marko_4*content", "__tests__/template.marko_2*content");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#7/fill", open);
	_scope($scope0_id, {
		input_title: (!$sg__input_title || $ui__input_show || $input_title__closures) && input.title,
		input_data: (!$sg__input_data || $ui__input_show || $input_data__closures) && input.data,
		open,
		"ClosureScopes:input_data/9": $wi__input_data && $input_data__closures,
		"ClosureScopes:input_title/8": _write_if($scope0_reason, 1) && $input_title__closures,
		"ClosureScopes:open/10": $open__closures
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		input_data: ["input.data"],
		open: "4:6"
	}) || (_filled_guard($scope0_reason, 1) && (!$sg__input_title || $ui__input_show || $input_title__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !$sg__input_title) && _client_guard($scope0_reason, 0) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_title#5/subscribers", "input_title"), _filled_guard($scope0_reason, 2) && (!$sg__input_data || $ui__input_show || $input_data__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_data", input.data, !$sg__input_data) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_data#6/subscribers", "input_data"));
}, 1);

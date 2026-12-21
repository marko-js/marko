// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
function len(data) {
	return data.label.length;
}
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko/shell#5",
	"__tests__/template.marko/content#3"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#3": "__tests__/template.marko/content#3",
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5 __tests__/template.marko/subscribe/open#1;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, "; b%;<button>toggle</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_data = _write_guard($scope0_reason, 0), $wi__input_data = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_data__closures = new Set();
	const $open__closures = new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "#text/0", len(input.data), $wg__input_data)}</p>`);
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_data#2");
				_subscribe($wi__input_data && $input_data__closures, _scope($scope2_id, {}, "__tests__/template.marko", "7:4"), "__tests__/template.marko/subscribe/input_data#2", $wg__input_data);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 1, 0, 0, 1);
		_subscribe($open__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), "__tests__/template.marko/subscribe/open#1");
	}, void 0, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("caught");
	}, 0, "__tests__/template.marko/content#3", "__tests__/template.marko/shell#5");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#4", open);
	_scope($scope0_id, {
		input_data: input.data,
		open,
		"ClosureScopes:input_data/6": $wi__input_data && $input_data__closures,
		"ClosureScopes:open/7": $open__closures
	}, "__tests__/template.marko", 0, {
		input_data: ["input.data"],
		open: "4:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_data", input.data, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_data#6", "input_data");
}, 1);

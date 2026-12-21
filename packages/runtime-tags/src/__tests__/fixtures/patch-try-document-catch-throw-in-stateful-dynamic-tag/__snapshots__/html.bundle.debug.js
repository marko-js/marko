// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
function len(data) {
	return data.label.length;
}
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko/shell#8",
	"__tests__/template.marko/content#5"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#5": "__tests__/template.marko/content#5",
	"__tests__/template.marko/shell#8": "__tests__/template.marko/shell#8 __tests__/template.marko/subscribe/full#3 __tests__/template.marko/setup/Full+Short+full#9;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, "; b%;<button>toggle</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_data = _write_guard($scope0_reason, 0), $wi__input_data = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_data__closures = new Set();
	const $full__closures = new Set();
	const Full = { content: _content_resume("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<p>${_text_mark($scope1_id, "#text/0", len(input.data), $wg__input_data)}</p>`);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/subscribe/input_data#2");
		_subscribe($wi__input_data && $input_data__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), "__tests__/template.marko/subscribe/input_data#2", $wg__input_data);
	}, $scope0_id) };
	const Short = { content: _content_resume("__tests__/template.marko/content#4", () => {
		const $scope3_id = _scope_id();
		_scope_reason();
		_html("<p>short</p>");
	}, $scope0_id) };
	let full = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_dynamic_tag($scope2_id, "#text/0", full ? Full : Short, {});
		_subscribe($full__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "12:2"), "__tests__/template.marko/subscribe/full#3");
	}, void 0, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("caught");
	}, 0, "__tests__/template.marko/content#5", "__tests__/template.marko/shell#8");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_write($scope0_id, "PatchWrite:Full", Full, 1);
	_patch_write($scope0_id, "PatchWrite:Short", Short, 1);
	_patch_let($scope0_id, "__tests__/template.marko/fill/full#6", full);
	_scope($scope0_id, {
		input_data: input.data,
		Full,
		Short,
		full,
		"ClosureScopes:input_data/8": $wi__input_data && $input_data__closures,
		"ClosureScopes:full/11": $full__closures
	}, "__tests__/template.marko", 0, {
		input_data: ["input.data"],
		Full: "4:9",
		Short: "7:9",
		full: "10:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_data", input.data, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_data#7", "input_data");
}, 1);

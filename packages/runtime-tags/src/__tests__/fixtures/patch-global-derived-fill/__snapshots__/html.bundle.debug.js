// template.marko
const $template = "<button>inc</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button>inc</button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_name = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const greeting = $global$1.prefix + ":" + input.name;
	let count = 0;
	_html(`<button>inc</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (count < 2) {
			const $scope1_id = _scope_id();
			_html(`<span>${_text_mark($scope1_id, "#text/0", greeting, $scope0_page || _write_guard($scope0_reason, 0))} ${_text_mark($scope1_id, "#text/1", count, 2)}</span>`);
			_client_guard((2 | $uf__input_name) << 1, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/greeting#3");
			_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_fill_global_subscribe("__tests__/template.marko/global/$global_prefix#1", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_filled_guard((2 | $uf__input_name) << 1, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/greeting#3", "greeting");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#2", count);
	_scope($scope0_id, {
		input_name: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.name,
		greeting,
		count
	}, "__tests__/template.marko", 0, {
		input_name: ["input.name"],
		greeting: "1:8",
		count: "2:6"
	}) || _filled_guard((2 | $uf__input_name) << 1, 0) && _patch_write($scope0_id, "PatchMarkedWrite:greeting", greeting, !_server_guard((2 | $uf__input_name) << 1, 0));
}, 1);

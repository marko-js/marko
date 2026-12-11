// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button>t</button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_promise = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", input.promise, (n) => {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "#text/0", $global$1.brand + "km", $scope0_page)}</em>`);
				_fill_global_subscribe("__tests__/template.marko_2_$global_brand#0:11", $scope2_id, 1);
				_scope($scope2_id, {}, "__tests__/template.marko", "4:4");
			}, $scope0_page, 1, 0, 0, $scope0_reason, 0, 1);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_input_promise#0:4/setup");
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_promise && _patch_render($scope0_id, "__tests__/template.marko_1_input_promise#0:4/setup", "input_promise");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#5/fill", open);
	_scope($scope0_id, {
		input_promise: input.promise,
		open
	}, "__tests__/template.marko", 0, {
		input_promise: ["input.promise"],
		open: "1:6"
	}) || $fg__input_promise && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 0));
}, 1);

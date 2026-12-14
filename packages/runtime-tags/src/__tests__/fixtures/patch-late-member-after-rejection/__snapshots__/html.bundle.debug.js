// template.marko
const $template = "<!><!><button>t</button><!><!>";
const $walks = "b%b b%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;b%b b%;<!><!><button>t</button><!><!>",
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell !;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 2), $fg__input_outer = _filled_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	_if(() => {
		if (input.fail) {
			const $scope3_id = _scope_id();
			let x = true;
			_if(() => {
				if (x) {
					const $scope4_id = _scope_id();
					_html(`<p>${_escape(boom("client"))}</p>`);
					_scope($scope4_id, {}, "__tests__/template.marko", "6:4");
					return 0;
				}
			}, $scope3_id, "#text/0", 1, 1, 0, 0, 1);
			_patch_let($scope3_id, "__tests__/template.marko_3_x#1/fill", x);
			_scope($scope3_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_3*shell"], $scope0_reason, 0);
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			_await($scope1_id, "#text/0", input.outer, (a) => {
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label)}</span>`);
				_client_guard($scope0_reason, 2) && _patch_render($scope2_id, "__tests__/template.marko_2_input_label#0:7/subscribe");
				_subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, {}, "__tests__/template.marko", "13:4"), "__tests__/template.marko_2_input_label#0:7/subscribe", $wg__input_label);
			}, void 0, 1, 0, 0, $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_outer#0:6/setup");
			_scope($scope1_id, {}, "__tests__/template.marko", "12:2");
			return 0;
		}
	}, $scope0_id, "#text/2");
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_outer && _patch_render($scope0_id, "__tests__/template.marko_1_input_outer#0:6/setup", "input_outer");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#8/fill", open);
	_scope($scope0_id, {
		input_outer: input.outer,
		input_label: input.label,
		open,
		"ClosureScopes:input_label/10": $wi__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_outer: ["input.outer"],
		input_label: ["input.label"],
		open: "10:6"
	}) || ($fg__input_outer && _patch_write($scope0_id, "PatchMarkedWrite:input_outer", input.outer, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#7/subscribers", "input_label"));
}, 1);

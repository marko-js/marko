// template.marko
const $template = "<button class=open>pend</button><button class=inc>inc</button><button class=settle>settle</button><!><!>";
const $walks = " b b b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content __tests__/template.marko_2_v#1:2/subscribe;D%c%;<b><!>:<!></b>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b b b%;<button class=open>pend</button><button class=inc>inc</button><button class=settle>settle</button><!><!>",
	"__tests__/template.marko_1*shell": [[[
		[
			"PatchAwaitBody:#text/0",
			"__tests__/template.marko_2*content",
			"1"
		],
		"__tests__/template.marko_1_p#0:9/setup",
		"__tests__/template.marko_1_n#0:11/setup"
	]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	let n = 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button class=inc>inc</button>${_el_mark($scope0_id, "#button/1")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/2")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $if_content__v__closures = new Set();
			const v = input.label + n;
			_await($scope1_id, "#text/0", p, (x) => {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "#text/0", v)}:${_text_mark($scope2_id, "#text/1", x, 2)}</b>`);
				_subscribe($if_content__v__closures, _scope($scope2_id, {}, "__tests__/template.marko", "9:4"), "__tests__/template.marko_2_v#1:2/subscribe");
			}, 1, 1, 0, 0, 0, 0, 1);
			_patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:8_n#0:11/setup", _filled_guard($scope0_reason, 2) && "^input_label");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"ClosureScopes:v/15": $if_content__v__closures
			}, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/3", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:8/setup", "input_label");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#9/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#10/fill", resolve);
	_patch_let($scope0_id, "__tests__/template.marko_0_n#11/fill", n);
	_scope($scope0_id, {
		input_label: input.label,
		p: _write_if($scope0_reason, 1) && p,
		resolve,
		n
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		p: "1:6",
		resolve: "2:6",
		n: "3:6"
	}) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2));
}, 1);

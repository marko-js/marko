// data.js
const fetchThing = () => Promise.resolve("thing");

// template.marko
const $template = "<button class=n> </button><main></main>";
const $walks = " D l b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3;D ;<em> </em>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; D l ;<button class=n> </button><main></main>",
	"__tests__/template.marko/shell#2": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#3"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=n>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}<main>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", fetchThing(), (value) => {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "#text/0", value, 0, 0, 0)}</em>`);
				_scope($scope2_id, {}, "__tests__/template.marko", "7:6");
			}, 1, 0, 0, 0, 0);
			_write_if($scope0_reason, 0) && _scope($scope1_id, {}, "__tests__/template.marko", "6:4");
			return 0;
		}
	}, $scope0_id, "#main/2", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_html(`</main>${_el_mark($scope0_id, "#main/2", $wg__input_show)}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, { n }, "__tests__/template.marko", 0, { n: "3:6" });
}, 1);

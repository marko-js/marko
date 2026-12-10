// data.js
const fetchThing = () => Promise.resolve("thing");

// template.marko
_shells({
	a1: "a1;D ;<em> </em>",
	a: "a !a2; D l ;<button class=n> </button><main></main>",
	a0: [[[["Pa", "a1"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=n>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}<main>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", fetchThing(), (value) => {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "a", value, 0, 0, 0)}</em>`);
				_scope($scope2_id, {});
			}, 1, 0, 0, 0, 0, 0);
			_write_if($scope0_reason, 0) && _scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "c", 1, $wg__input_show, 1, 0, 0, ["a0"], $scope0_reason, 0);
	_html(`</main>${_el_mark($scope0_id, "c", $wg__input_show)}`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", n);
	_scope($scope0_id, { g: n });
}, 1);

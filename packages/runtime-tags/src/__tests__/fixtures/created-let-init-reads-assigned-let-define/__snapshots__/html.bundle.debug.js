// template.marko
const WORD = "w";
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $rendered;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$rendered = 1;
			let x = 1;
			let y = x;
			const Body = { content: _content("__tests__/template.marko/content#1", ({ v, w }) => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason();
				_html(`<span>${_escape(v + w)}</span>`);
			}, $scope1_id) };
			Body.content({
				v: y,
				w: WORD
			});
			_html(`<p>${_text_mark($scope1_id, "#text/1", input.a, _write_guard($scope0_reason, 2))}</p><button>${_text_mark($scope1_id, "#text/3", x + input.a)}</button>${_el_mark($scope1_id, "#button/2")}`);
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_scope($scope1_id, {
				x: _write_if($scope0_reason, 2) && x,
				_: _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "2:2", { x: "3:8" });
			return 0;
		}
	}, $scope0_id, "#text/0", _write_guard($scope0_reason, 0), $wg__input_show);
	_scope($scope0_id, { input_a: ($wg__input_show || $rendered) && input.a }, "__tests__/template.marko", 0, { input_a: ["input.a"] });
}, 1);

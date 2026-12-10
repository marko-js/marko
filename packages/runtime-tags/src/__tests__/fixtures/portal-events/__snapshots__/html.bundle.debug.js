// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let a = 0;
	let b = 0;
	let open = true;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_script($scope1_id, "__tests__/template.marko_1_b#0:5", 0);
			_scope($scope1_id, {}, "__tests__/template.marko", "9:8");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<p class=counts>${_text_mark($scope0_id, "#text/1", a)}:${_text_mark($scope0_id, "#text/2", b, 2)}</p><button class=hit>hit</button><button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/3")}</main>`), _trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko_0");
	_script($scope0_id, "__tests__/template.marko_0_a#4");
	_scope($scope0_id, {
		a,
		b,
		open
	}, "__tests__/template.marko", 0, {
		a: "1:6",
		b: "2:6",
		open: "3:6"
	});
}, 1);

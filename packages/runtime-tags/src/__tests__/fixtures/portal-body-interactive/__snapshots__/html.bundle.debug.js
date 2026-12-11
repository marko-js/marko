// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let open = true;
	let count = 0;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main><button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_portal_class("body", "modal-open");
			_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#0/portal", 1);
			_portal_body("body", () => {
				const $scope2_id = _scope_id();
				_html(`<div class=modal><button class=inc>${_text_mark($scope2_id, "#text/1", count)}</button>${_el_mark($scope2_id, "#button/0")}</div>`);
				_script($scope2_id, "__tests__/template.marko_2");
				_subscribe($count__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "9:10"), "__tests__/template.marko_2_count#0:3/subscribe");
			}, $scope1_id, "#portal/1");
			_scope($scope1_id, {}, "__tests__/template.marko", "8:8");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_html("</main><footer>end</footer>"), _trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		open,
		count,
		"ClosureScopes:count/4": $count__closures
	}, "__tests__/template.marko", 0, {
		open: "1:6",
		count: "2:6"
	});
}, 1);

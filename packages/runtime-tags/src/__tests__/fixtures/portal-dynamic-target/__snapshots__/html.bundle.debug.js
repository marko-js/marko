// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let target = "#a";
	let count = 0;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><div id=a></div><div id=b></div><button class=move>move</button>${_el_mark($scope0_id, "#button/0")}`);
	const $portal_target = target;
	_portal_class($portal_target, "active");
	_portal_attr($portal_target, "data-slot", "yes");
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#1/portal", 1, { "Portal:0": $portal_target }, 1);
	_portal_body($portal_target, () => {
		const $scope1_id = _scope_id();
		_html(`<button class=inc>${_text_mark($scope1_id, "#text/1", count)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko_1");
		_subscribe($count__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "9:6"), "__tests__/template.marko_1_count#0:4/subscribe");
	}, $scope0_id, "#portal/2", 1);
	_trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		target,
		count,
		"ClosureScopes:count/5": $count__closures
	}, "__tests__/template.marko", 0, {
		target: "1:6",
		count: "2:6"
	});
}, 1);
